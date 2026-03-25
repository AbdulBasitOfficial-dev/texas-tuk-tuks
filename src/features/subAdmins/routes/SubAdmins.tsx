import {ChangeEvent, Dispatch, SetStateAction, useMemo, useState} from "react";
import {ColumnDef} from "@tanstack/react-table";
import {Button, Dropdown, SearchBar, Table} from "../../../../libs/libs-web";
import {formatDate, showDeleteConfirmation, showError} from "../../../../libs/libs-utils";
import Pagination from "../../../../libs/libs-web/table/components/Pagination.tsx";
import {useNavigate} from "react-router-dom";
import {EllipsisVerticalIcon} from "@heroicons/react/24/outline";
import FullscreenLoader from "../../../components/Loaders/FullScreenLoader.tsx";
import useGetAllSubAdmins from "../hooks/useGetAllSubAdmins.tsx";
import {User} from "../../../types";
import {useMutation} from "react-query";
import {deleteSubAdmin} from "../api/deleteSubAdmin.ts";
import {useProfile} from "../../../hooks/useProfile.ts";


const SubAdmins = () => {
    const {userProfile, loading: profileLoading} = useProfile();
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const {users, loading, refetch} = useGetAllSubAdmins()
    const {mutateAsync: removeSubAdmin} = useMutation(deleteSubAdmin, {
        onError: showError,
    });

    const canAdd = userProfile?.customClaims?.scopes?.includes('add-user')
    const canEdit = userProfile?.customClaims?.scopes?.includes('edit-user')
    const canDelete = userProfile?.customClaims?.scopes?.includes('delete-user')

    const handleDelete = async (id: string) => {
        if (id) {
            await removeSubAdmin(id);
            await refetch();
        }
    };

    const columns = useMemo<ColumnDef<User>[]>(
        () => [
            {
                header: () => <span className="pl-5">Name</span>,
                accessorFn: (row) => row.displayName,
                id: 'name',
                cell: (info) => (
                    <span className="flex flex-col pl-5 gap-2.5 mb-2">
                        {info.row.original.displayName}
                    </span>
                ),
            },
            {
                header: () => <span className="pl-5">Email</span>,
                accessorFn: (row) => row.email,
                id: 'email',
                cell: (info) => (
                    <span className="flex flex-col pl-5 gap-2.5 mb-2">
                        {info.row.original.email}
                    </span>
                ),
            },
            {
                header: () => <span className="pl-5">Permissions</span>,
                accessorFn: (row) => row.customClaims?.scopes,
                id: 'permission',
                cell: (info) => (
                    <div className="flex flex-col pl-5 mb-2">
                        {info.row.original.customClaims?.scopes.map((scope) => <span key={scope}>{scope}</span>)}
                    </div>
                ),
            },
            {
                header: 'Date',
                accessorFn: (row) => row,
                id: 'date',
                cell: (info) => (
                    <span>{`Created at ${formatDate(info.row.original.metadata?.creationTime)}`}</span>
                ),
            },
            {
                header: '',
                accessorFn: () => {
                },
                size: 5,
                id: 'action',
                cell: (info) => {
                    const options = [];
                    canEdit && options.push({
                        action: () =>
                            navigate(`edit/${info.row.original.uid}`, {
                                state: info.row.original
                            }),
                        title: 'Edit',
                    })
                    canDelete && options.push({
                        action: () => {
                            showDeleteConfirmation(
                                () => handleDelete(info.row.original.uid),
                                'Sub admin has been deleted!'
                            );
                        },
                        title: 'Delete',
                    })
                    return (canEdit || canDelete) && (
                        <div className="flex items-center justify-between gap-2">
                            <Dropdown options={options}>
                                <EllipsisVerticalIcon className="w-5 h-5"/>
                            </Dropdown>
                        </div>
                    );
                },
            },
        ],
        [canDelete, canEdit]
    );

    function handlePageShift(
        action: 'prev' | 'next',
        setCurrentPage: Dispatch<SetStateAction<number>>
    ) {
        switch (action) {
            case 'prev': {
                setCurrentPage((prev) => prev - 1);
                break;
            }
            case 'next': {
                setCurrentPage((prev) => prev + 1);
                break;
            }
        }
    }

    if (loading || profileLoading) {
        return <FullscreenLoader/>;
    }

    return (
        <div className="flex flex-col gap-8 p-10">
            <div className="flex gap-2 flex-wrap w-full items-center justify-between">
                <h1 className="font-montserrat font-bold text-xl md:text-2xl lg:text-3xl 2xl:text-4xl">Sub Admins</h1>
                <div className="w-full sm:w-96 flex gap-4">
                    {
                        canAdd && (
                            <Button variant="primary" type="button" extraClasses="w-64 justify-center"
                                    onClick={() => navigate('add-new-sub-admin')}>
                                Add Sub Admin
                            </Button>
                        )
                    }
                    <SearchBar
                        id="dashboard-search"
                        placeholder="Search"
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setSearchValue(e.target.value)
                        }
                    />
                </div>
            </div>
            <Table columns={columns} data={users!} globalFilter={searchValue}
                   setGlobalFilter={setSearchValue}/>

            <div className="flex items-center justify-center gap-2 mt-12">
                <Pagination
                    currentPage={currentPage}
                    totalCount={users?.length || 0}
                    pageSize={10}
                    onPageChange={(page: number) => setCurrentPage(page + 1)}
                    onNextButtonClick={() => handlePageShift('next', setCurrentPage)}
                    onPreviousButtonClick={() => handlePageShift('prev', setCurrentPage)}
                />
            </div>

        </div>
    );
};

export default SubAdmins;
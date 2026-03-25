import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Papa from "papaparse";
import { ColumnDef } from "@tanstack/react-table";

import { useProducts } from "../hooks/useProducts.ts";
import FullscreenLoader from "../../../components/Loaders/FullScreenLoader.tsx";
import {
  Button,
  Checkbox,
  SearchBar,
  SelectMenu,
  Table,
} from "../../../../libs/libs-web";
import { TableItemType } from "../types";
import {
  formatDate,
  showDeleteConfirmation,
  showError,
  showSuccess,
} from "../../../../libs/libs-utils";
import photoIcon from "../../../assets/images/photo-icon.webp";
import Pagination from "../../../../libs/libs-web/table/components/Pagination.tsx";
import { Link, useLocation, useNavigate } from "react-router-dom";
import dummyImage from "../../../assets/images/dummy-product.webp";
import { useMutation } from "react-query";
import { deleteProduct } from "../api/deleteProduct.ts";
import { useCategoriesData } from "../../products/hooks/useCategoriesData.tsx";
import { useProfile } from "../../../hooks/useProfile.ts";
import { addNewProduct } from "../../products/api/addNewProduct.ts";
import { addNewCategory } from "../../Category/api/addNewCategory.ts";

const priceOptions = [
  {
    label: "Low to high",
    value: "asc",
  },
  {
    label: "High to low",
    value: "desc",
  },
];
const Dashboard = () => {
  const { userProfile, loading: profileLoading } = useProfile();
  const { categories, loading: categoriesLoading } = useCategoriesData();
  const page = new URLSearchParams(window.location.search).get("page") || "1";
  const category = new URLSearchParams(window.location.search).get("category");
  const priceOption = new URLSearchParams(window.location.search).get("order");
  const [currentPage, setCurrentPage] = useState(parseInt(page));
  const [currentCategory, setCurrentCategory] = useState(category || undefined);
  const [filterBySku, setFilterBySku] = useState(false);
  const [currentPriceOption, setCurrentPriceOption] = useState(
    priceOption || undefined
  );
  const {
    data: products,
    loading,
    refetch,
    searchValue,
    setSearchValue,
    search,
  } = useProducts(
    currentPage,
    filterBySku,
    currentCategory,
    currentPriceOption
  );
  const navigate = useNavigate();
  const pathname = useLocation().pathname;
  const { mutateAsync } = useMutation(deleteProduct, {
    onError: showError,
  });
  const { mutateAsync: addProduct, isLoading } = useMutation(addNewProduct, {
    onError: showError,
  });
  const { mutateAsync: addCategory } = useMutation(addNewCategory, {
    onError: showError,
  });

  useEffect(() => {
    let url = `${pathname}?page=${currentPage}`;
    if (currentCategory) {
      url += `&category=${currentCategory}`;
    }
    if (currentPriceOption) {
      url += `&orderby=price&order=${currentPriceOption}`;
    }
    navigate(url);
  }, [currentCategory, currentPage, currentPriceOption, navigate, pathname]);

  const handleSearch = (e: any) => {
    e.preventDefault();
    search();
  };
  const canAdd = userProfile?.customClaims?.scopes.includes("add-product");
  const canEdit = userProfile?.customClaims?.scopes.includes("edit-product");
  const canDelete =
    userProfile?.customClaims?.scopes.includes("delete-product");
  const canAddCategory =
    userProfile?.customClaims?.scopes?.includes("add-category");
  const handleDelete = useCallback(
    async (id?: number) => {
      if (id) {
        await mutateAsync(id);
        await refetch();
      }
    },
    [mutateAsync, refetch]
  );

  const columns = useMemo<ColumnDef<TableItemType>[]>(
    () => [
      {
        header: () => (
          <img src={photoIcon} alt="header-icon" className="w-5 h-5 mx-auto" />
        ),
        accessorFn: (row) => row,
        id: "image",
        size: 100,
        cell: (info) => (
          <img
            src={
              info.row.original.images.length > 0
                ? info.row.original.images[0].src
                : dummyImage
            }
            alt="cart"
            className="w-12 h-12 mx-auto"
          />
        ),
      },
      {
        header: "Name",
        accessorFn: (row) => row.name,
        id: "name",
        size: 300,
        cell: (info) => (
          <div className="flex flex-col gap-2.5 mb-2">
            <span>{info.row.original.name}</span>
            <div className={`w-full group-hover:flex hidden gap-2.5`}>
              {canEdit && (
                <Link
                  to={`/edit/${info.row.original.id}?page=${new URLSearchParams(
                    window.location.search
                  ).get("page")}`}
                  state={info.row.original}
                >
                  <span className="text-sm text-primary-normal hover:text-blue-400 underline underline-offset-4 cursor-pointer">
                    Edit
                  </span>
                </Link>
              )}
              {canDelete && (
                <Link to={""}>
                  <span
                    className="text-sm text-red-600 hover:text-red-500 underline underline-offset-4 cursor-pointer"
                    onClick={() =>
                      showDeleteConfirmation(
                        handleDelete,
                        "Product has been deleted.",
                        info.row.original.id
                      )
                    }
                  >
                    Delete
                  </span>
                </Link>
              )}
            </div>
          </div>
        ),
      },
      {
        header: "SKU",
        accessorFn: (row) => row.sku,
        id: "sku",
        cell: (info) => info.getValue(),
      },
      {
        header: "Stock",
        accessorFn: (row) => row,
        id: "stock",
        cell: (info) => (
          <div>
            {info.row.original.stock_status === "instock"
              ? `In stock ${
                  info.row.original.stock_quantity
                    ? `(${info.row.original.stock_quantity})`
                    : ""
                } `
              : "Out of stock"}
          </div>
        ),
      },
      {
        header: "Price",
        accessorFn: (row) => row.price,
        size: 100,
        id: "price",
        cell: (info) => (
          <div className="flex flex-col gap-2">
            <span
              className={info.row.original.sale_price ? `line-through` : ""}
            >
              {info.row.original.regular_price}
            </span>
            {info.row.original.sale_price && (
              <span>{info.row.original.sale_price}</span>
            )}
          </div>
        ),
      },
      {
        header: "Categories",
        accessorFn: (row) => row.categories,
        id: "categories",
        cell: (info) =>
          info.row.original.categories.map((category) => {
            return (
              <div key={`${Date.now()}${Math.random()}`}>{category.name}</div>
            );
          }),
      },
      {
        header: "Tags",
        accessorFn: (row) => row.tags,
        id: "tags",
        cell: (info) =>
          info.row.original.tags.map((tag) => {
            return <div key={`${Date.now()}${Math.random()}`}>{tag.name}</div>;
          }),
      },
      {
        header: "Date",
        accessorFn: (row) => row,
        id: "date",
        cell: (info) => (
          <div>
            {info.row.original.date_modified
              ? `Last modified ${formatDate(info.row.original.date_modified)}`
              : `Published ${formatDate(info.row.original.date_created)}`}
          </div>
        ),
      },
    ],
    [canDelete, canEdit, handleDelete]
  );

  async function handlePageShift(
    action: "prev" | "next",
    setCurrentPage: Dispatch<SetStateAction<number>>
  ) {
    switch (action) {
      case "prev": {
        setCurrentPage((prev) => prev - 1);

        break;
      }
      case "next": {
        setCurrentPage((prev) => prev + 1);
        break;
      }
    }
  }

  const handleCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: async (result: any) => {
        const data = result.data.filter((item: any) =>
          Object.values(item).some((value) => value)
        );

        for (const item of data) {
          if (
            categories?.findIndex(
              (category) => category.label === item.Category
            ) === -1
          ) {
            await addCategory({
              name: item.Category,
            });
          }

          const product = {
            type: item.Type.toLowerCase() === "new" ? "simple" : "grouped",
            stock_quantity: item.Stock,
            regular_price: item.SellingPrice,
            sale_price: item.SellingPrice,
            images: item.PhotoURLs.split(",").map((url: string) => ({
              src: url,
            })),
            description: item.Description,
            categories: [
              {
                name: item.Category,
              },
            ],
            featured: item.Featured !== "0",
          };

          await addProduct(product);
        }

        await refetch();
        showSuccess("Products added successfully!");
      },
    });
  };

  if (profileLoading || categoriesLoading || loading || !products?.data) {
    return <FullscreenLoader />;
  }

  return (
    <div className="flex flex-col gap-8 p-10">
      <div className="flex flex-col gap-2 flex-wrap w-full ">
        <h1 className="font-montserrat font-bold text-xl md:text-2xl lg:text-3xl 2xl:text-4xl">
          Products
        </h1>
        <div className="w-full flex justify-between items-start">
          <div className="flex items-center gap-4">
            <SelectMenu
              id="categories"
              isObject={true}
              options={categories}
              placeholder="Filter By Category:"
              extraClasses="w-[236px]"
              value={currentCategory ? parseInt(currentCategory) : undefined}
              onChange={(value) => {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                setCurrentCategory(+value.target.value);
              }}
            />
            <SelectMenu
              id="prices"
              isObject={true}
              options={priceOptions}
              placeholder="Filter By Price:"
              extraClasses="w-[200px]"
              value={currentPriceOption ? currentPriceOption : undefined}
              onChange={(value) => {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                setCurrentPriceOption(value.target.value);
              }}
            />
            {currentCategory && (
              <span
                className="text-primary-normal text-sm underline cursor-pointer font-montserrat font-medium"
                onClick={() => {
                  setCurrentCategory(undefined);
                  setCurrentPriceOption(undefined);
                }}
              >
                Clear All Filter
              </span>
            )}
          </div>
          <form onSubmit={handleSearch} className={"flex flex-col gap-2"}>
            <div className="flex gap-2.5 justify-end">
              {canAddCategory && (
                <Button
                  type="button"
                  variant="primary"
                  extraClasses="px-5"
                  onClick={() => navigate("/add-new-category")}
                >
                  Add Category
                </Button>
              )}
              {canAdd && (
                <Button
                  variant="primary"
                  type="button"
                  extraClasses="px-5"
                  onClick={() => navigate("/add-new")}
                >
                  Add Product
                </Button>
              )}
              {canAdd && (
                <>
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer text-primary-normal font-montserrat font-medium px-5 py-2 border border-primary-normal rounded-md hover:bg-primary-normal hover:text-white transition-all duration-300 ease-in-out"
                  >
                    {isLoading ? "Uploading..." : "Upload CSV"}
                  </label>
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleCSV}
                    disabled={isLoading}
                  />
                </>
              )}
            </div>

            <div className="flex gap-2.5">
              <Checkbox
                id="filterBySku"
                checked={filterBySku}
                label="Filter By SKU"
                onChange={() => setFilterBySku((prevState) => !prevState)}
              />
              <SearchBar
                id="dashboard-search"
                expanded={false}
                placeholder="Search"
                value={searchValue}
                onChange={(value) => setSearchValue(value.target.value.trim())}
              />
              <Button type="submit" variant="primary" extraClasses="px-5">
                Search
              </Button>
            </div>
          </form>
        </div>
      </div>
      <Table columns={columns} data={products.data} />

      <div className="flex items-center justify-center gap-2 mt-12">
        <Pagination
          currentPage={currentPage}
          totalCount={products.totalProducts}
          pageSize={10}
          onPageChange={(page: number) => setCurrentPage(page + 1)}
          onNextButtonClick={() => handlePageShift("next", setCurrentPage)}
          onPreviousButtonClick={() => handlePageShift("prev", setCurrentPage)}
        />
      </div>
    </div>
  );
};

export default Dashboard;

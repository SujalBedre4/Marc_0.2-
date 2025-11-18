
// Product list reducer
export const productsReducer = (
  state = { loading: false, products: [], error: null },
  action
) => {
  switch (action.type) {
    case "PRODUCT_LIST_REQUEST":
      return { loading: true, products: [], error: null };
    case "PRODUCT_LIST_SUCCESS":
      return { loading: false, products: action.payload, error: null };
    case "PRODUCT_LIST_FAIL":
      return { loading: false, products: [], error: action.payload };
    default:
      return state;
  }
};

// Product details reducer
export const productDetailsReducer = (
  state = { loading: false, product: null, error: null },
  action
) => {
  switch (action.type) {
    case "PRODUCT_DETAILS_REQUEST":
      return { loading: true, product: null, error: null };
    case "PRODUCT_DETAILS_SUCCESS":
      return { loading: false, product: action.payload, error: null };
    case "PRODUCT_DETAILS_FAIL":
      return { loading: false, product: null, error: action.payload };
    default:
      return state;
  }
};

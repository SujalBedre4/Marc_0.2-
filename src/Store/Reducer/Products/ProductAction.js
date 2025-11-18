// Product list action
export const listProduct = () => async (dispatch) => {
  try {
    dispatch({ type: "PRODUCT_LIST_REQUEST" });

    const response = await fetch("http://localhost:5001/api/products/products");
    const data = await response.json();

    if (data.success) {
      dispatch({
        type: "PRODUCT_LIST_SUCCESS",
        payload: data.products,
      });
    } else {
      dispatch({
        type: "PRODUCT_LIST_FAIL",
        payload: data.message || "Failed to fetch products",
      });
    }
  } catch (error) {
    dispatch({
      type: "PRODUCT_LIST_FAIL",
      payload: error.message,
    });
  }
};

// Product details action
export const getProductDetails = (id) => async (dispatch) => {
  try {
    dispatch({ type: "PRODUCT_DETAILS_REQUEST" });

    const response = await fetch(`http://localhost:5001/api/products/products/${id}`);
    
   
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
   
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      console.error("Response text:", text);
      throw new Error("Response is not JSON");
    }

    const data = await response.json();

    if (data.success) {
      dispatch({
        type: "PRODUCT_DETAILS_SUCCESS",
        payload: data.product,
      });
    } else {
      dispatch({
        type: "PRODUCT_DETAILS_FAIL",
        payload: data.message || "Failed to fetch product details",
      });
    }
  } catch (error) {
    console.error("Fetch error:", error);
    dispatch({
      type: "PRODUCT_DETAILS_FAIL",
      payload: error.message,
    });
  }
};

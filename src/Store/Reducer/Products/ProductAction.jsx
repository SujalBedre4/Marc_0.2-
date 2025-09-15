import axios from "axios";
import {
  PRODUCT_LIST_FAIL,
  PRODUCT_LIST_SUCCESS,
  PRODUCT_LIST_REQUEST,
  PRODUCT_DETAILS_FAIL,
  PRODUCT_DETAILS_SUCCESS,
  PRODUCT_DETAILS_REQUEST,
} from "./productConstant";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const listProduct = () => async (dispatch) => {
  try {
    dispatch({ type: PRODUCT_LIST_REQUEST });
    const { data } = await axios.get(`${API_BASE_URL}/api/products/products/`);
    // console.log("API Response:", data);
    const products = Array.isArray(data) ? data : data?.products || [];
    dispatch({ type: PRODUCT_LIST_SUCCESS, payload: products });
  } catch (error) {
    console.error("API Error:", error); // Check for errors
    dispatch({
      type: PRODUCT_LIST_FAIL,
      payload:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch products",
    });
  }
};

export const productDetails = () => async(dispatch) =>{
  
}
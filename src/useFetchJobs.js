// src/useFetchJobs.js
import { useEffect, useReducer } from "react";
import axios from "axios";

// ✅ Using Remotive API (Global Remote + Hybrid + On-site jobs)
const API_URL = "https://remotive.com/api/remote-jobs";

// 🎯 Define actions for reducer
const ACTIONS = {
  MAKE_REQUEST: "make-request",
  GET_DATA: "get-data",
  ERROR: "error",
};

// 🧠 Reducer to handle job fetch state
function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.MAKE_REQUEST:
      return { loading: true, jobs: [] };

    case ACTIONS.GET_DATA:
      return { ...state, loading: false, jobs: action.payload.jobs };

    case ACTIONS.ERROR:
      return { ...state, loading: false, error: action.payload.error, jobs: [] };

    default:
      return state;
  }
}

// ⚡ Custom hook for fetching jobs
export default function useFetchJobs(params) {
  const [state, dispatch] = useReducer(reducer, { jobs: [], loading: true });

  useEffect(() => {
    const cancelToken = axios.CancelToken.source();
    dispatch({ type: ACTIONS.MAKE_REQUEST });

    axios
      .get(API_URL, {
        cancelToken: cancelToken.token,
        params: {
          search: params.search || "",
          location: params.location || "",
          limit: 50, // 🧩 show more jobs per request
        },
      })
      .then((res) => {
        // ✅ Handle if data is valid
        if (res.data && Array.isArray(res.data.jobs)) {
          dispatch({ type: ACTIONS.GET_DATA, payload: { jobs: res.data.jobs } });
        } else {
          dispatch({
            type: ACTIONS.ERROR,
            payload: { error: "Invalid data format from API" },
          });
        }
      })
      .catch((e) => {
        if (axios.isCancel(e)) return;
        dispatch({ type: ACTIONS.ERROR, payload: { error: e.message } });
      });

    return () => cancelToken.cancel();
  }, [params]);

  return state;
}





import express from "express"
import { createTour, deleteTour, getAllTour, getFeaturedTour, getSingleTour, getTourBySearch, getTourCount, updateTour } from "../Controllers/tourControllers.js";
 import { verifyAdmin } from "../Utils/verifyToken.js";



const router = express.Router()

// create new tour
router.post('/', verifyAdmin, createTour)

// update new tour
router.put('/:id', verifyAdmin, updateTour)

// delete tour
router.delete('/:id', verifyAdmin, deleteTour)

// get single tour
router.get('/:id', getSingleTour)

// getAll tour
router.get('/', getAllTour)

// get tour by search tour
router.get('/search/getTourBySearch', getTourBySearch);

// get featured tour
router.get('/search/getFeaturedTours', getFeaturedTour);

// get tour count
router.get('/search/getTourCount', getTourCount);


export default router;
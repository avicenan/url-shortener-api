import express from "express";
import shortenController from "../controller/shorten-controller.js";

const router = new express.Router();

// shorten
router.post("/api/shorten", shortenController.create);
router.get("/api/shorten/:code", shortenController.get);
router.put("/api/shorten/:code", shortenController.update);
router.delete("/api/shorten/:code", shortenController.destroy);
router.get("/api/shorten/:code/stats", shortenController.stats);

// frontend
router.get("/n", shortenController.frontend);

// redirect
router.get("/:code", shortenController.redirect);

export { router };

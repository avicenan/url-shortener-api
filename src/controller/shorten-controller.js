import shortenService from "../services/shorten-service.js";

const create = async (req, res, next) => {
  try {
    const request = req.body;
    const result = await shortenService.create(request);
    res.status(201).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const get = async (req, res, next) => {
  try {
    const code = req.params.code;
    const result = await shortenService.get(code);

    if (!result) {
      res.status(404).json({
        message: "URL not found",
      });
    } else {
      res.status(200).json({
        data: result,
      });
    }
  } catch (e) {
    next(e);
  }
};

const update = async (req, res, next) => {
  try {
    const code = req.params.code;
    const request = req.body;
    const result = await shortenService.update(code, request);
    if (!result) {
      res.status(404).json({
        message: "URL not found",
      });
    } else {
      res.status(200).json({
        data: result,
      });
    }
  } catch (e) {
    next(e);
  }
};

const destroy = async (req, res, next) => {
  try {
    const code = req.params.code;
    const result = await shortenService.destroy(code);
    if (!result) {
      res.status(404).json({
        message: "URL not found",
      });
    } else {
      res.status(200).json({
        message: "URL deleted successfully",
      });
    }
  } catch (e) {
    next(e);
  }
};

const stats = async (req, res, next) => {
  try {
    const code = req.params.code;
    const result = await shortenService.stats(code);
    if (!result) {
      res.status(404).json({
        message: "URL not found",
      });
    } else {
      res.status(200).json({
        data: result,
      });
    }
  } catch (e) {
    next(e);
  }
};

const redirect = async (req, res, next) => {
  try {
    const code = req.params.code;
    const result = await shortenService.redirect(code);
    if (!result) {
      res.status(404).json({
        message: "URL not found",
      });
    } else {
      res.redirect(result.url);
    }
  } catch (e) {
    next(e);
  }
};

const frontend = async (req, res, next) => {
  try {
    res.sendFile("public/index.html", { root: "." });
    res.sendFile("public/styles.css", { root: "." });
    res.sendFile("public/script.js", { root: "." });
  } catch (e) {
    next(e);
  }
};

export default {
  create,
  get,
  update,
  destroy,
  stats,
  redirect,
  frontend,
};

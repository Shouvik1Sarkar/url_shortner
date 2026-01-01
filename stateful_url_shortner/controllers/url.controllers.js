import Url from "../models/url.models.js";
import shortid from "shortid";
async function handleCreateShortId(req, res) {
  const body = req.body;
  if (!body) {
    return res.status(500).json({
      error: "No data found",
    });
  }

  const originalUrl = req.body?.url;
  const shortId = shortid.generate();

  if (!originalUrl) {
    return res.status(500).json({
      error: "No url found",
    });
  }
  if (!shortId) {
    return res.status(500).json({
      error: "No short url generated",
    });
  }
  console.log("==============");

  const url = await Url.create({
    shortId,
    originalUrl,
    viewHistory: [],
    createdBy: req.user._id,
  });
  console.log("==============");
  if (!url) {
    return res.status(500).json({
      error: "No url in db generated",
    });
  }

  return res.render("home", {
    id: shortId,
  });
  return res.status(201).json({
    mssg: `http://localhost:8000/url/${shortId}`,
  });
}

async function handleRedirectUrl(req, res) {
  const shortId = req.params.id;
  if (!shortId) {
    return res.status(500).json({
      error: "No short url generated",
    });
  }

  const url = await Url.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: { timeStamp: Date.now() },
      },
    }
  );

  if (!url) {
    return res.status(500).json({
      error: "No url in db generated",
    });
  }
  const originalUrl = url.originalUrl;

  if (!originalUrl) {
    return res.status(500).json({
      error: "No url found",
    });
  }

  return res.redirect(originalUrl);
}

async function handleanalytics(req, res) {
  const shortId = req.params.id;
  if (!shortId) {
    return res.status(500).json({
      error: "No short url generated",
    });
  }

  const url = await Url.findOne({
    shortId,
  });

  if (!url) {
    return res.status(500).json({
      error: "No url in db generated",
    });
  }
  //   const originalUrl = url.originalUrl;

  //   if (!originalUrl) {
  //     return res.status(500).json({
  //       error: "No url found",
  //     });
  //   }

  return res
    .status(201)
    .json({ clicks: url.visitHistory.length, view_details: url.visitHistory });
}

export { handleCreateShortId, handleRedirectUrl, handleanalytics };

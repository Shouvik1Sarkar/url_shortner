import URL from "../models/url.models.js";
import shortid from "shortid";
async function handleGenerateUrl(req, res) {
  const url = req.body?.url;
  const shortId = shortid.generate();
  if (!req.user) {
    return res.redirect("/login");
  }
  const created_url = await URL.create({
    shortId,
    redirectURL: url,
    clickHistory: [],
    createdBy: req.user._id,
  });

  return res.render("home", {
    id: shortId,
  });

  // return res.status(201).json({
  //   mssg: "Short Id created.",
  //   shortId: shortId,
  //   complete_url: `http://localhost:8000/url/${shortId}`,
  //   url_data: created_url,
  // });
}

async function handleRedirectUrl(req, res) {
  const shortId = req.params?.id;

  if (!shortId) {
    return res.json(404).json({ error: "SHORT ID NOT FOUND" });
  }
  const find_url = await URL.findOneAndUpdate(
    {
      shortId,
    },

    {
      $push: {
        clickHistory: {
          timeStamp: Date.now(),
        },
      },
    }
  );

  if (!find_url) {
    return res.json(404).json({ error: "USER NOT FOUND" });
  }

  const redirect_url = find_url.redirectURL;
  console.log(redirect_url);
  return res.redirect(redirect_url);
}

async function handleanalytics(req, res) {
  const shortId = req.params?.id;

  if (!shortId) {
    return res.json(404).json({ error: "SHORT ID NOT FOUND" });
  }
  const find_url = await URL.findOne({
    shortId,
  });

  if (!find_url) {
    return res.json(404).json({ error: "USER NOT FOUND" });
  }

  const analytics = find_url.clickHistory.length;
  return res.status(201).json({
    clicks: analytics,
    history: find_url.clickHistory,
  });
}
export { handleGenerateUrl, handleRedirectUrl, handleanalytics };

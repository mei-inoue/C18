var express = require("express");
var router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * POST /search
 * フォームから受け取ったキーワードでブログを検索して表示
 */
router.post("/", async function (req, res, next) {
  const keyword = req.body.keyword || "";

  try {
    // title または detal にキーワードが含まれるブログを検索
    const blogs = await prisma.blog.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { detal: { contains: keyword } },
        ],
      },
    });

    // 結果ページを表示
    res.render("search", { blogs, keyword });
  } catch (error) {
    console.error("❌ Search error:", error);
    res.status(500).send("検索中にエラーが発生しました");
  }
});

/**
 * GET /search
 * → GETではアクセス不可（直接URLを叩いたらリダイレクト）
 */
router.get("/", (req, res) => {
  res.redirect("/"); // メインページに戻す
});

module.exports = router;
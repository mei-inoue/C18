var express = require("express");
var router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/**
 * GET /
 * すべてのブログ記事を取得して表示
 */
router.get("/", async function (req, res, next) {
  try {
    const blogs = await prisma.blog.findMany();
    res.render("index", { blogs });
  } catch (error) {
    console.error(error);
    res.status(500).send("ブログ一覧の取得中にエラーが発生しました");
  }
});

/**
 * POST /
 * 新しいブログ投稿を作成（投稿日は自動生成）
 */
router.post("/", async function (req, res, next) {
  const { name, title, detal } = req.body;

  // 現在の日時を日本時間で取得
  const now = new Date();
  const dateString = now.toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });

  try {
    await prisma.blog.create({
      data: {
        name: name || "名無しさん",
        title: title,
        detal: detal,
        date: dateString, // Prismaのdateフィールドに現在時刻を保存
      },
    });

    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("ブログ投稿中にエラーが発生しました");
  }
});

module.exports = router;

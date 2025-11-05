export default async function handler(req, res) {
  try {
    const body = req.body || {};

    // ✅ 飞书验证 challenge
    if (body.challenge) {
      return res.status(200).json({ challenge: body.challenge });
    }

    // ✅ 打印事件体（仅供调试）
    console.log("Feishu Event:", body);

    // ✅ 返回成功响应
    return res.status(200).json({ code: 0, msg: "ok" });
  } catch (error) {
    console.error("Callback Error:", error);
    return res.status(500).json({ code: -1, msg: "internal error" });
  }
}

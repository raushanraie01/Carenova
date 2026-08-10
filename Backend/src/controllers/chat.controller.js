import { generateResponse, generateTitle } from "../services/ai.service.js";
import chatModel from "../models/chat.model.js";
import messageModel from "../models/message.model.js";

export async function sendMessage(req, res) {
  const { message, chatId } = req.body;

  let chat;

  if (!chatId) {
    const title = await generateTitle(message);
    console.log("Generated Title", title);
    chat = await chatModel.create({
      user: req.user.id,
      title,
    });
  } else {
    chat = await chatModel.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        message: "Chat not found",
      });
    }
    // must belongs from the same user
    if (chat.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to access this chat",
      });
    }
  }

  await messageModel.create({
    chat: chat._id,
    content: message,
    role: "user",
  });

  return res.status(201).json({
    message: "New Message Created Successfully 😍",
    chat,
  });
}

export async function getChat(req, res) {
  const user = req.user;

  const chats = await chatModel.find({ user: user.id });
  res.status(200).json({
    message: "Chats fetched successfully",
    success: true,
    chats,
  });
}

export async function getMessage(req, res) {
  const { chatId } = req.params;
  if (!chatId) {
    return res.status(400).json({
      message: "Chat id not Found",
      success: false,
      err: "provide chat Id",
    });
  }

  const messages = await messageModel.find({ chat: chatId });

  res.status(200).json({
    message: "Message fetch successfully",
    success: true,
    messages,
  });
}

export async function deleteChat(req, res) {
  const { chatId } = req.params;

  const chat = await chatModel.findOneAndDelete({
    user: req.user.id,
  });

  const message = await messageModel.findOneAndDelete({
    chat: chatId,
  });

  if (!chat) {
    return res.status(404).json({
      message: "chat not Found",
      success: false,
      err: "invalid chat id",
    });
  }

  res.status(200).json({ message: "Chat deleted Successfully", success: true });
}

import { customAlphabet } from "nanoid";
import { prismaClient } from "../application/database.js";

const create = async (request) => {
  const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890", 6);
  const url = {
    url: request.url,
    shortCode: nanoid(),
  };

  return prismaClient.url.create({
    data: url,
    select: {
      id: true,
      shortCode: true,
      url: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

const get = async (code) => {
  return prismaClient.url.findFirst({
    where: {
      shortCode: code,
    },
    select: {
      id: true,
      shortCode: true,
      url: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

const update = async (code, request) => {
  return prismaClient.url.update({
    where: {
      shortCode: code,
    },
    data: {
      url: request.url,
      updatedAt: new Date(),
    },
    select: {
      id: true,
      shortCode: true,
      url: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

const destroy = async (code) => {
  const url = await get(code);
  if (!url) {
    return null;
  }
  return prismaClient.url.delete({
    where: {
      shortCode: code,
    },
  });
};

const stats = async (code) => {
  return prismaClient.url.findFirst({
    where: {
      shortCode: code,
    },
    select: {
      id: true,
      shortCode: true,
      url: true,
      createdAt: true,
      updatedAt: true,
      accessCount: true,
    },
  });
};

const redirect = async (code) => {
  return prismaClient.url.update({
    where: {
      shortCode: code,
    },
    data: {
      accessCount: {
        increment: 1,
      },
    },
    select: {
      id: true,
      shortCode: true,
      url: true,
      createdAt: true,
      updatedAt: true,
      accessCount: true,
    },
  });
};

export default {
  create,
  get,
  update,
  destroy,
  stats,
  redirect,
};

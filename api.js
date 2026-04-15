
const basePostHost = "https://webdev-api.sky.pro";
const personalKey = "za";
const postsHost = `${basePostHost}/api/v1/${personalKey}/instapro`;
import { getToken } from "./index.js";

export function getPosts({ token }) {
  return fetch(postsHost, {
    method: "GET",
    headers: {
      Authorization: token,
    },
  })
    .then((response) => {
      if (response.status === 401) {
        throw new Error("Нет авторизации");
      }
      if (response.status === 500) {
        throw new Error(
          "Сейчас этот функционал не работает по техническим причинам. Попробуйте позже",
        );
      }
      return response.json();
    })
    .then((data) => {
      return data.posts;
    });
}

export function registerUser({ login, password, name, imageUrl }) {
  return fetch(baseHost + "/api/user", {
    method: "POST",
    body: JSON.stringify({
      login,
      password,
      name,
      imageUrl,
    }),
  }).then((response) => {
    if (response.status === 400) {
      throw new Error("Такой пользователь уже существует");
    }
    return response.json();
  });
}

export function loginUser({ login, password }) {
  return fetch(baseHost + "/api/user/login", {
    method: "POST",
    body: JSON.stringify({
      login,
      password,
    }),
  }).then((response) => {
    if (response.status === 400) {
      throw new Error("Неверный логин или пароль");
    }
    return response.json();
  });
}

// Загружает картинку в облако, возвращает url загруженной картинки
export function uploadImage({ file }) {
  const data = new FormData();
  data.append("file", file);

  return fetch(baseHost + "/api/upload/image", {
    method: "POST",
    body: data,
  }).then((response) => {
    if (response.status === 500) {
      throw new Error(
        "Сейчас этот функционал не работает по техническим причинам. Попробуйте позже",
      );
    }
    return response.json();
  });
}

export function commentUser({ description, imageUrl }) {
  return fetch(postsHost, {
    method: "POST",
    headers: {
      Authorization: getToken(),
    },
    body: JSON.stringify({
      description,
      imageUrl,
    }),
  }).then((response) => {
    if (response.status === 500) {
      throw new Error(
        "Сейчас этот функционал не работает по техническим причинам. Попробуйте позже",
      );
    }
    return response.json();
  });
}

export function likePost(postId, isLiked) {
  const method = isLiked ? "dislike" : "like";
  console.log(postId);
  return fetch(`${postsHost}/${postId}/${method}`, {
    method: "POST",
    headers: {
      Authorization: getToken(),
    },
    body: JSON.stringify({
      postId,
    }),
  }).then((response) => {
    if (response.status === 500) {
      throw new Error(
        "Сейчас этот функционал не работает по техническим причинам. Попробуйте позже",
      );
    }
    return response.json();
  });
}

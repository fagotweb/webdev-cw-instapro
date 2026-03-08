import { renderHeaderComponent } from "./header-component.js";
import { renderUploadImageComponent } from "./upload-image-component.js";
import { uploadImage } from "../api.js";

let imageUrl = "";

export function renderAddPostPageComponent({ appEl, onAddPostClick }) {
  const render = () => {
    // @TODO: Реализовать страницу добавления поста
    const appHtml = `
    <div class="page-container">
      <div class="header-container"></div>
      <div class="form">
        <h3 class="form-title">Cтраница добавления поста</h3>        
        <div class="form-inputs">
          <div class="upload-image-container"></div>
          <input type="text" id="description-input" class="input" placeholder="Ваш комментарий" />                  
          <button class="button" id="add-button">Добавить</button>  
        </div>     
      </div>
    </div>
  `;

    appEl.innerHTML = appHtml;

    renderHeaderComponent({
      element: document.querySelector(".header-container"),
    });

    const uploadImageContainer = appEl.querySelector(".upload-image-container");

    renderUploadImageComponent({
      element: uploadImageContainer,
      onImageUrlChange(newImageUrl) {
        imageUrl = newImageUrl;
      },
    });

    

    document.getElementById("add-button").addEventListener("click", () => {

      const description = document.getElementById("description-input").value;

    if (!description) {
          alert("Введите комментарий");
          return;
        }


      uploadImage({ file })
                .then((user) => {
                  onAddPostClick(user.user);
                })
                // .catch((error) => {
                //   console.warn(error);
                //   setError(error.message);
                // });
      // onAddPostClick({
      //   description: "Описание картинки",
      //   imageUrl: "https://image.png",
      // });
    });


  };

  render();
}

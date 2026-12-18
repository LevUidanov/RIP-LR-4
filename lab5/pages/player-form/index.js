import {MainPage} from '../main/index.js';
import {ProductPage} from '../product/index.js';
import {ajax, requestError} from '../../modules/ajax.js';
import {playerUrls} from '../../modules/playerUrls.js';

export class PlayerFormPage {
    constructor(parent, id = null) {
        this.parent = parent;
        this.id = id;
    }

    render() {
        const editing = this.id !== null;
        this.parent.innerHTML = `
            <section class="player-form-page">
                <button id="form-back" type="button" class="btn btn-outline-light mb-3">Назад</button>
                <h1>${editing ? 'Редактирование игрока' : 'Добавление игрока'}</h1>
                <p role="status"></p>
                <form>
                    <fieldset>
                        <label class="form-label" for="form-name">Имя игрока</label>
                        <input class="form-control mb-3" id="form-name" name="title" autocomplete="off">
                        <label class="form-label" for="form-position">Позиция</label>
                        <input class="form-control mb-3" id="form-position" name="position" autocomplete="off">
                        <label class="form-label" for="form-photo">Путь к фотографии</label>
                        <input class="form-control mb-3" id="form-photo" name="src" autocomplete="off">
                        <label class="form-label" for="form-description">Описание</label>
                        <textarea class="form-control" id="form-description" name="text" rows="4"></textarea>
                    </fieldset>
                </form>
            </section>
        `;
        const page = this.parent.firstElementChild;
        const form = page.querySelector('form');
        form.onsubmit = (event) => event.preventDefault();
        page.querySelector('#form-back').onclick = () => {
            if (editing) new ProductPage(this.parent, this.id).render();
            else new MainPage(this.parent).render();
        };
        if (!editing) return;

        const fields = form.querySelector('fieldset');
        const message = page.querySelector('[role="status"]');
        fields.disabled = true;
        message.textContent = 'Загрузка данных для редактирования…';
        ajax.get(playerUrls.byId(this.id), (player, status) => {
            if (!form.isConnected) return;
            if (status !== 200 || !player) {
                message.textContent = requestError(player, status);
                return;
            }
            ['title', 'position', 'src', 'text'].forEach((field) => {
                form.elements.namedItem(field).value = player[field] ?? '';
            });
            fields.disabled = false;
            message.textContent = '';
        });
    }
}

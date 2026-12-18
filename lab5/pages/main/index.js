import {ProductCardComponent} from '../../components/product-card/index.js';
import {ButtonGroupComponent} from '../../components/button-group/index.js';
import {ProductPage} from '../product/index.js';
import {PlayerFormPage} from '../player-form/index.js';
import {ajax, requestError} from '../../modules/ajax.js';
import {playerUrls} from '../../modules/playerUrls.js';

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.position = 'Все';
        this.pending = null;
    }

    render() {
        this.parent.innerHTML = `
            <section>
                <div class="roster-heading mb-3">
                    <h1>ФК Спартак Москва: основной состав</h1>
                    <button id="add-player" class="btn btn-primary" type="button">Добавить игрока</button>
                </div>
                <form id="player-filter" class="player-filter mb-3">
                    <div>
                        <label for="player-name" class="form-label">Имя игрока</label>
                        <input id="player-name" class="form-control" type="search" placeholder="Например, Максименко">
                    </div>
                    <button class="btn btn-outline-light" type="submit">Найти</button>
                </form>
                <div id="player-positions"></div>
                <p id="player-status" role="status"></p>
                <div id="cards"></div>
            </section>
        `;
        this.cards = this.parent.querySelector('#cards');
        this.status = this.parent.querySelector('#player-status');
        this.nameInput = this.parent.querySelector('#player-name');
        this.parent.querySelector('#add-player').onclick = () => new PlayerFormPage(this.parent).render();
        this.parent.querySelector('#player-filter').onsubmit = (event) => {
            event.preventDefault();
            this.loadPlayers();
        };
        const positions = ['Все', 'Вратарь', 'Защитник', 'Полузащитник', 'Нападающий'];
        const filters = new ButtonGroupComponent(this.parent.querySelector('#player-positions'));
        filters.render(positions, (event) => {
            const button = event.target.closest('button[data-position]');
            if (!button) return;
            this.position = button.dataset.position;
            event.currentTarget.querySelectorAll('button').forEach((item) => {
                item.classList.toggle('active', item === button);
            });
            this.loadPlayers();
        });
        this.loadPlayers();
    }

    loadPlayers() {
        this.pending?.abort();
        this.cards.replaceChildren();
        this.status.textContent = 'Загрузка состава…';
        const url = playerUrls.list({
            title: this.nameInput.value,
            position: this.position === 'Все' ? '' : this.position
        });
        this.pending = ajax.get(url, (players, status) => {
            if (!this.cards.isConnected) return;
            if (status !== 200 || !Array.isArray(players)) {
                this.status.textContent = requestError(players, status);
                return;
            }
            this.status.textContent = players.length ? '' : 'Игроки не найдены.';
            players.forEach((player) => {
                const card = new ProductCardComponent(this.cards);
                card.render(player, (id) => new ProductPage(this.parent, id).render());
            });
        });
    }
}

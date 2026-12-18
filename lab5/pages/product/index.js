import {ProductComponent} from '../../components/product/index.js';
import {BackButtonComponent} from '../../components/back-button/index.js';
import {MainPage} from '../main/index.js';
import {PlayerFormPage} from '../player-form/index.js';
import {ajax, requestError} from '../../modules/ajax.js';
import {playerUrls} from '../../modules/playerUrls.js';

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    render() {
        this.parent.innerHTML = '<section><p role="status">Загрузка игрока…</p></section>';
        const page = this.parent.firstElementChild;
        const statusElement = page.querySelector('[role="status"]');
        const back = new BackButtonComponent(page);
        back.render(() => new MainPage(this.parent).render());
        page.prepend(page.querySelector('#back-button'));

        ajax.get(playerUrls.byId(this.id), (player, status) => {
            if (!page.isConnected) return;
            if (status !== 200 || !player) {
                statusElement.textContent = requestError(player, status);
                return;
            }
            statusElement.remove();
            new ProductComponent(page).render(player, () => new PlayerFormPage(this.parent, this.id).render());
        });
    }
}

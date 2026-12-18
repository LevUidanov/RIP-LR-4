import {ProductCardComponent} from "../../components/product-card/index.js";
import {ButtonGroupComponent} from "../../components/button-group/index.js";
import {ProductPage} from "../product/index.js";
import {players} from "../../data/players.js";
import {sortSpartakShirtNumbers} from "../../modules/spartakRoster.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.position = "Все"
    }

    get pageRoot() {
        return document.getElementById('main-page')
    }

    get cardsRoot() {
        return document.getElementById('cards')
    }

    getData() {
        if (this.position === "Все") {
            return players
        }
        return players.filter((item) => item.position === this.position)
    }

    getHTML() {
        return (
            `
                <div id="main-page">
                    <h1>ФК Спартак Москва: основной состав</h1>
                    <section class="shirt-numbers" aria-labelledby="numbers-title">
                        <h2 id="numbers-title">Игровые номера</h2>
                        <p id="shirt-number-list" aria-live="polite"></p>
                        <small>Номера видимых игроков по убыванию</small>
                    </section>
                    <div id="cards" class="d-flex flex-wrap gap-3"></div>
                </div>
            `
        )
    }

    clickCard(e) {
        const cardId = e.target.dataset.id

        const productPage = new ProductPage(this.parent, cardId)
        productPage.render()
    }

    clickFilter(e) {
        const position = e.target.dataset.position
        if (!position) {
            return
        }

        this.position = position
        document.querySelectorAll('#button-group .btn').forEach((button) => {
            button.classList.toggle('active', button === e.target)
        })
        this.renderCards()
    }

    renderCards() {
        this.cardsRoot.innerHTML = ''
        const visiblePlayers = this.getData()
        const numbersByPosition = new Map()
        for (const player of visiblePlayers) {
            if (!numbersByPosition.has(player.position)) numbersByPosition.set(player.position, [])
            numbersByPosition.get(player.position).push(player.shirtNumber)
        }
        this.pageRoot.querySelector('#shirt-number-list').textContent =
            sortSpartakShirtNumbers(...numbersByPosition.values())
        visiblePlayers.forEach((item) => {
            const productCard = new ProductCardComponent(this.cardsRoot)
            productCard.render(item, this.clickCard.bind(this))
        })
    }

    render() {
        this.parent.innerHTML = ''
        const html = this.getHTML()
        this.parent.insertAdjacentHTML('beforeend', html)

        const positions = ["Все", "Вратарь", "Защитник", "Полузащитник", "Нападающий"]
        const buttonGroup = new ButtonGroupComponent(this.pageRoot)
        buttonGroup.render(positions, this.clickFilter.bind(this))

        this.pageRoot.insertBefore(document.getElementById('button-group'), this.pageRoot.querySelector('.shirt-numbers'))
        this.renderCards()
    }
}

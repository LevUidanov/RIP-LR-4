import {ProductComponent} from "../../components/product/index.js";
import {BackButtonComponent} from "../../components/back-button/index.js";
import {MainPage} from "../main/index.js";
import {players} from "../../data/players.js";
import {mergeSpartakPlayerProfiles, spartakClubProfile} from "../../modules/spartakRoster.js";
import {BallViewer} from "../../components/ball-viewer/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent
        this.id = id
    }

    getData() {
        return players.find((item) => item.id === Number(this.id))
    }

    get pageRoot() {
        return document.getElementById('product-page')
    }

    getHTML() {
        return (
            `
                <div id="product-page">
                    <div class="detail-grid">
                        <div id="player-profile"></div>
                        <section class="ball-panel" aria-labelledby="ball-title">
                            <h2 id="ball-title">Красно-белый мяч</h2>
                            <div class="ball-stage">
                                <p role="status">Загружаем 3D-модель…</p>
                            </div>
                            <div class="ball-actions">
                                <span>Перетаскивайте для вращения, прокручивайте для масштаба</span>
                                <button type="button" class="btn btn-outline-light btn-sm ball-reset">Сбросить вид</button>
                            </div>
                        </section>
                    </div>
                </div>
            `
        )
    }

    clickBack() {
        this.ballViewer?.dispose()
        const mainPage = new MainPage(this.parent)
        mainPage.render()
    }

    render() {
        this.parent.innerHTML = ''
        const html = this.getHTML()
        this.parent.insertAdjacentHTML('beforeend', html)

        const backButton = new BackButtonComponent(this.pageRoot)
        backButton.render(this.clickBack.bind(this))

        const data = this.getData()
        this.pageRoot.prepend(this.pageRoot.querySelector('#back-button'))

        const profile = mergeSpartakPlayerProfiles(data, spartakClubProfile)
        const product = new ProductComponent(this.pageRoot.querySelector('#player-profile'))
        product.render(profile)
        this.ballViewer = new BallViewer(this.pageRoot.querySelector('.ball-stage'))
        this.ballViewer.mount()
    }
}

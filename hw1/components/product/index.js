export class ProductComponent {
    constructor(parent) {
        this.parent = parent
    }

    getHTML(data) {
        return (
            `
                <div class="card mb-3 player-profile">
                    <div class="row g-0">
                        <div class="col-md-4">
                            <img src="${data.src}" class="card-img-side" alt="${data.title}">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h1 class="card-title h4">${data.title}</h1>
                                <p class="card-text">${data.club} · ${data.city}</p>
                                <p class="card-text">Позиция: ${data.position}</p>
                                <p class="card-text">${data.text}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        )
    }

    render(data) {
        const html = this.getHTML(data)
        this.parent.insertAdjacentHTML('beforeend', html)
    }
}

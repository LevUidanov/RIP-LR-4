class Ajax {
    get(url, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url);
        xhr.responseType = 'json';
        xhr.timeout = 8000;
        xhr.onload = () => callback(xhr.response, xhr.status);
        xhr.onerror = () => callback(null, 0);
        xhr.ontimeout = () => callback(null, 0);
        xhr.send();
        return xhr;
    }
}

export const ajax = new Ajax();

export function requestError(data, status) {
    if (status === 0) {
        return 'Не удалось связаться с API. Проверьте запуск ЛР-4 на порту 3000 и настройку CORS.';
    }
    return data?.error || `Не удалось загрузить данные (HTTP ${status}).`;
}

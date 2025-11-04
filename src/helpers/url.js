

export function urlHasNameParam() {
    return window.location.href.includes('?name=')
}
export function getNameParam() {
    const queryString = window.location.href.split("?")[1]
    const params = new URLSearchParams(queryString)
    return params.get('name')
} 




/**export function urlHasNameParam() {
    return window.location.href.includes('?name=')
}

export function getNameParam() {
    const queryString = window.location.href.split("?")[1]
    const params = new URLSearchParams(queryString)
    return params.get('name')
}

export function getYouTubeVideoId(url) {
    const paramsString = url.split('?').at(-1)
    const params = new URLSearchParams(paramsString);

    if(params.has('v')) return params.get('v')
    
    return false
}*/
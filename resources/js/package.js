function getBanners() {
    return window.config?.category?.banners ?? {}
}

function getListingExtra(from, to) {
    let add = 0
    Object.keys(getBanners()).forEach((indices) => {
        indices.split(',').forEach((index) => {
            if (!isNaN(index) && index <= to && index >= from) {
                add++
            }
        })
    })

    return add
}

function getListingSize(pageSize) {
    return pageSize - getListingExtra(0, pageSize)
}

function getListingCount(count, pageSize) {
    let curCount = count % getListingSize(pageSize)
    return curCount + getListingExtra(0, curCount)
}

function getAmongProductsBanner(count, pageSize) {
    const banners = getBanners()
    const listingCount = getListingCount(count, pageSize)
    const key = Object.keys(banners).find((key) => key.split(',').find((splittedKey) => splittedKey - 1 == listingCount))

    return key ? banners[key] : null
}

document.addEventListener('vue:loaded', function (event) {
    const globalProperties = event.detail.vue.config.globalProperties

    globalProperties.getListingCount = getListingCount
    globalProperties.getListingSize = getListingSize
    globalProperties.getAmongProductsBanner = getAmongProductsBanner
})

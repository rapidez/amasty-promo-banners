@if(!isset($slider))
    <template v-for="banner in [getAmongProductsBanner(count, {{ Rapidez::config('catalog/frontend/grid_per_page', 12) }})]">
        <component
            v-if="banner"
            v-bind:is="banner.banner_link ? 'a' : 'div'"
            v-bind:href="banner.banner_link ? url(banner.banner_link) : null"
            class="relative block px-5 py-10"
        >
            <img v-bind:src="'{{ config('rapidez.media_url') }}/amasty/ampromobanners/' + banner.banner_img" alt="">
            <div
                v-if="banner.banner_title"
                class="absolute inset-0 text-center text-white font-bold"
            >
                @{{ banner.banner_title }}
            </div>
        </component>
    </template>
@endif

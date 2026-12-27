<template>
    <footer>
        <div class="row">
            <ul class="links">
                <li><a href="https://www.gamersforfreedom.com/" target="_blank">Gamers for Freedom</a></li>
            </ul>

            <div class="powered">
                Powered by <a href="https://vuejs.org/" target="_blank"><img src="@/assets/images/vue.png" alt="Vue.js logo" /></a>
            </div>
        </div>
    </footer>
</template>

<style scoped lang="scss">
    @use '@/assets/scss/variables' as *;

    footer {
        background: $black;
        padding: 1rem;
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;

        .row {
            max-width: $textWidth;
            margin: 0 auto;
            display: flex;
        }

        ul {
            list-style: none;
            padding-left: 0;

            li {
                display: inline-block;
                padding-bottom: 0;

                a {
                    font-family: $titleFont;
                    color: $white;
                    text-decoration: none;
                    margin: 0 1rem;
                    font-size: 1.6rem;

                    &:hover {
                        color: $yellow;
                    }
                }

                &:first-child a {
                    margin-left: 0;
                }
            }

            &.links {
                margin-top: 1rem;

                li a {
                    font-size: 1.2rem;
                }
            }
        }

        .powered {
            margin-top: 1rem;
            flex: 1;
            text-align: right;
            color: $white;
            font-family: $titleFont, sans-serif;
            font-size: 1.2rem;

            img {
                height: 1rem;
                margin-left: 5px;
            }
        }
    }

    @media screen and (max-width: $smallScreen) {

        footer {

            ul li a {
                margin: 0 0.5rem;
                font-size: 1.4rem;
            }

            .powered {
                font-size: 1.4rem;
            }

            img {
                height: 1.4rem;
            }
        }
    }
</style>

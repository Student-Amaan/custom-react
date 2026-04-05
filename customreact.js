


const createElement = {
    type: 'a',
    props: {
        href: 'www.google.com',
        target: '_blank',
    },
    Children: 'click me to navigate google page',
}

const mainContainer = document.querySelector('#root')

customRander(mainContainer, createElement)
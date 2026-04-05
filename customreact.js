function customRander(container, createElement){
    // ya code problem karta ha [agar h1 ata ha ya dev ya koi our elements hum loop base code lakanga]
    /*
    const newElement = document.createElement(createElement.type)
    newElement.innerHTML = createElement.Children
    newElement.setAttribute('href', createElement.props.href)
    newElement.setAttribute('target', createElement.props.href)

    container.appendChild(newElement)
    */

    const secondCode = document.createElement(createElement.type)
    secondCode.innerHTML = createElement.Children
    for (const prop in createElement.props) {
        if(prop === 'children') continue
        secondCode.setAttribute(prop, createElement.props[prop])
       
        
        
    }
    container.appendChild(secondCode)
}


const createElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank',
    },
    Children: 'click me to navigate google page',
}

const mainContainer = document.querySelector('#root')

customRander(mainContainer, createElement)
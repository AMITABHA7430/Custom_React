const mainContainer=document.querySelector("#root")

const reactElement={
    type:"a",
    props : {
       href : "https://www.google.com",
       target : "_blank",
    },
    content:"click on me to go to google"
}
function customRender(reactElement,mainContainer){
    const newElement=document.createElement(reactElement.type)
    newElement.innerHTML=reactElement.content
    newElement.setAttribute("href",reactElement.props.href)
    newElement.setAttribute("target",reactElement.props.target)
    mainContainer.appendChild(newElement)
}
customRender(reactElement,mainContainer)


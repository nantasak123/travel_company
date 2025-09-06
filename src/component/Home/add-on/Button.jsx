import "../../../css/add-on/Button.css"
export function Button(props){
    return(
        <button className="button">
            {props.text}
        </button>
    )
}
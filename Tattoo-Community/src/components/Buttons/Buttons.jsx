
export const Button = ({name}) => {
    return ( 
      <button className="button"> {name}</button>
    );
}

export const ButtonTabs = ({name, switchColor}) => {

    return (
        <button onClick={() => switchColor()} className="button button__tabs">{name}</button>
    )

}

export const ButtonForm = ({type,name}) => {
    return (

    <button className='button form__button' type={type}>{name}</button>

    )
}
 

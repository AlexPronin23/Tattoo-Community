
export const Button = ({name}) => {
    return ( 
      <button className="button"> {name}</button>
    );
}

export const ButtonTabs = ({name, dataTabs}) => {

    return (
        <button  className="button button__tabs" data-tabs-color = {dataTabs}>{name}</button>
    )

}

export const ButtonForm = ({name}) => {
    return (

    <button className='button form__button'>{name}</button>

    )
}
 

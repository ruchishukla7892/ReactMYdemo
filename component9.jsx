// function ChildComponent(props)
function ChildComponent({name,age}){
    //console.log(props);
    return(
        <>
          <h1 align="center"> Child component </h1>
          {/* {props.name}; */}
          {name}
          {children}
        </>
    )
}



function Comp9(){
    return(
        <>
        <h1 align="center">component 9</h1>
        <ChildComponent age={32} name={"varun"}>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequatur earum distinctio rem saepe blanditiis, dolorem delectus. Amet quia corrupti facere ex quisquam adipisci!
                 Id facilis, quis ullam sequi unde architecto?
                 <button>button</button>
            </p>
        </ChildComponent>
        </>
    );

}export default Comp9
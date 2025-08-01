export default function Log({turns}) {
   
    // if(!Array.isArray(turns)){
    //     return 
    //     <li>No game turns available</li>;
    // }
   

    return(
        <ol id="log">
            {turns.map((turn ) => (
                <li key={`${turn.square.row}${turn.square.col}`} >
                    {turn.player} selected {turn.square.row},{turn.square.col} 
                </li>
            ))}    
        </ol>
    );

}

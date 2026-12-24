
export function Input(){
    return(
        <div className="default-form">
        <p className="email-p">Email</p>
        <form action="" className="input-form"></form>
        </div>
    )
}

export function ErrorInput(){
    return(
        <div className="error-form">
            <p className="email-p">Email</p>
            <form action="" className="input-error-form"></form>
            <p className="error-description">Error</p>
        </div>
    )
}


type Props = {
    send: boolean
}
export default function MessageSendComponent({send}:Props) {
    return (
        <div className={ ` px-2 py-1 rounded-xl w-fit max-w-lg ${send?"bg-mauve-700/90 self-start":" self-end bg-sky-600/90"}`}>
            <p className="text-base font-extralight">
                {
                    send ? 
                    "lorem lorem loremlorem lorem loremlorem lorem loremlorem lorem loremlorem lorem loremlorem lorem loremlorem lorem loremlorem lorem loremlorem lorem lorem;"
                    :
                    "mensagem que você enviou;"
                }
            </p>
        </div>
    )
}

type Props = {
    value: number,
    count: number,
    setCount: React.Dispatch<React.SetStateAction<number>>,
    o: {name: string, age: number}
}



function Example({ value, count, setCount ,o }: Props) {
    return (
        <>{o.name} {o.age} </>
    )
}

export default Example
const Search = ({placeholder} : any) => {
    return (
        <div className="border border-[1px] rounded-[20px] w-[100%] p-1">
            <input placeholder={placeholder || 'Search'} className="border border-[#aaaaaa00] focus:border-[#aaa0] focus:outline-none" />
        </div>
    )
}

export default Search;
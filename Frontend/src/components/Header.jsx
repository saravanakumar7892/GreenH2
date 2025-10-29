export default function Header(){
    return (
        <div className="border-b border-neutral-300 px-10 py-3 flex w-full justify-between">
            <div className="flex">
                <img src="/vite.svg" className="h-8" />
                <p className="px-2 pt-1 font-bold">Green Hydrogen</p>
            </div>
            <div className="flex">
                <img src="/images/amasqisLogo1.png" className="h-8" />
                <img src="/images/amasqisLogo2.png" className="h-8" />
            </div>
        </div>
    );
}
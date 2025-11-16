const Container = ({ children }) => {
    return (
        <div className='flex justify-center'>
            <div className='w-[90%] xl:w-[1200px]'>{children}</div>
        </div>
    );
};
export default Container;

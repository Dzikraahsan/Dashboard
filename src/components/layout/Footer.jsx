const Footer = () => {

  const year = new Date().getFullYear();

  return (
    <footer className="w-full mt-8">

      <div className="w-full h-[0.85px] sm:h-[1.25px] lg:h-[1.1px]
                  bg-gradient-to-r
                  from-transparent
                  via-[#212320]/50
                  dark:via-[#eaebed]/50
                  to-transparent" />

      <div className="px-6 bg-transparent backdrop-blur-lg py-4 flex flex-col sm:flex-row text-center items-center justify-center text-[12px] md:text-sm lg:text-sm text-[#212320] dark:text-[#eaebed]">

        <p>
          © {year} MyDashboard. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
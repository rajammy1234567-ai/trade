import React from "react";
import "./hero.css";
import AboutSection from "./AboutSection";
import FooterSection from "./FooterSection";
import FaqSection from "./FaqSection";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

function HeroSection() {

  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRegister = () => {
    if (user) {
      navigate("/dashboard"); 
    } else {
      navigate("/login");
    }
  };

  return (
       <>
  
    <section id="home" className="tmx-hero-wrapper">

      {/* BACKGROUND EFFECTS */}
      <div className="tmx-hero-blur-one"></div>
      <div className="tmx-hero-blur-two"></div>

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* LEFT SIDE */}
          <div className="col-lg-6">

            <div className="tmx-hero-content">

              {/* BADGE */}
              <span className="tmx-hero-badge">
                🚀 AI Powered Trading Platform
              </span>

              {/* TITLE */}
              <h1 className="tmx-hero-title">
                Smart Tools <br />
                & AI Automation
              </h1>

              {/* DESCRIPTION */}
              <p className="tmx-hero-description">
                Experience next-generation trading with powerful AI tools,
                automation systems, real-time analytics and smart market
                intelligence to grow faster than ever.
              </p>

              {/* BUTTONS */}
              <div className="tmx-hero-buttons">

                <button className="tmx-register-btn" onClick={handleRegister}>
                 {user ? "Get Started" : "Register Now"}
                </button>

                <button className="tmx-demo-btn">
                  Live Demo
                </button>

              </div>

              {/* STATS */}
              <div className="tmx-hero-stats">

                <div className="tmx-single-stat">
                  <h3>50K+</h3>
                  <p>Users</p>
                </div>

                <div className="tmx-single-stat">
                  <h3>99%</h3>
                  <p>Accuracy</p>
                </div>

                <div className="tmx-single-stat">
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6 text-center">

            <div className="tmx-hero-image-wrapper">

              {/* GLOW */}
              <div className="tmx-image-glow"></div>

              {/* FLOATING CARDS */}

              <div className="tmx-floating-card tmx-card-one">
                📈 Live Analytics
              </div>

              <div className="tmx-floating-card tmx-card-two">
                🤖 AI Signals
              </div>

              <div className="tmx-floating-card tmx-card-three">
                💹 Smart Trading
              </div>

              {/* IMAGE BOX */}
              <div className="tmx-image-box">

                <img
                  src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSEhIVFhUVFRcVFhYVEhUYFRYVFhUWGBUWGBUYHSggGBolGxUXITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGhAQGy4lICYuLS0rKystLysvMC0tLS0tLS0tLS8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALMBGQMBIgACEQEDEQH/xAAcAAEAAgIDAQAAAAAAAAAAAAAABQYEBwECAwj/xABJEAACAQIDAgoGBgcGBgMAAAABAgADEQQSIQUxBgcTIkFRYXGBkSMycqGxsiQzQlJzwQgUJWKCotE0Q8Lh8PFTY4OSs9IVRGT/xAAZAQEAAwEBAAAAAAAAAAAAAAAAAgMEAQX/xAAsEQACAgEDBAAFBAMBAAAAAAAAAQIDERIhMQQTQVEiMoGhwUJxkbFhgvAU/9oADAMBAAIRAxEAPwDeMREAREQBERAEREAREQBERAEREARE4gHMREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREATVXHHw0xGEelh8M3Jlk5RnABNsxAUX3eqZtWaB4/W+n0h/+df/ACVJOtbldnBGYPjY2mm+srj9+mnxABk3hOO3Ej6zD0m7syn4maqiXbeivf2bxwfHfQP1uFdfZcN8QJOYPjd2a/rNUp+3Tv8AKTPnKdpHTH0d1SXk+p8Jw42fU9XF0hf7zZPmtJnDbQo1NadWm4/dqK3wM+PxPWniHU3VmHcxjtxHckfYd5zPk7B8KcbS+rxVZewVXt5XtJ3B8aW0k/v8/top95F5ztemd7vtH0pE0RguOvFL9bQpP3BlPxt7pO4Pjuon63CuO1HB9xA+Mj2pHe7E21EoOD429nP6z1E9qnf5byewXDXAVfUxdLuYlD5OBOOuS8ElZF+SwROlGqrAMrBgdxBBB7iJ3kCYiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCfPvH037QTsw6fM8+gp89cex/aQ/AT4tLK+WV2cI1zETmWlYEzdk4VKlTLUZlQAklAC3QLLfS+vTPfZux84FSo/J0zuIXM72NjkS400IzEgX69ZPp+qpSNOjhyHNr1qlXNUIG8BQoVQeoS6qmUmttjNf1EYJpPcmnTY1PC83Csz6gmqxNa9vWBUgAd1hpumt6ii5tuubX32vpebB4O4nDISMSjspItlCmw1vcN+Uui8DdjY9fo/o3t/dMUcdrU20Pfbxll9aglhMy9JdKUpan+2/4NEETiXPhnxe18CC4da1L7w5rqP3kJ3dov4SlmZzepJ8CdrQgmZhsPmYA7idbdXT7pJRyclLBhziZGJo5SR5doOoPlMczjWDqeTbPENtapy9TDFiaZpmpYncysouO/MfdN3zQfEIPp1T8Bvnpzfkou+Yvq4EREqLRERAEREAREQBERAEREAREQBERAEREAREQBPnfjzP7S/6NP8AOfRE+dePE/tM/hU/hLKuWVW8I1/PXCUc7qhNgzAEjfbpt22vPKZOzmtVTv8AiCJdFZaRTN4i2WGpUub2tuAA3AAWCjsAsPCcCdZx+rtcP9kqbdVwygjv1HnPW44PD55PZWntTrlSGUkEagg2IPWCJCbWPqnvnjQ2lUHNIzHo35vdvkJdQovTItj0rnFSiTXCbhjiK45Jm0Ays3S/aZWaOl2+7a3tG9vKxPgJ2KAG7nXeVF79gJ3D4zpVrFhY2AvfQAdnRME5amelVUq1hfUyMmZgVIszAdPNJ119+7qmfhAz5hRou1hYlFZyFOl2ABsTuvoNTIijWK3t0gjz6e8S68VmM5OrXPWifMZKreWEU9XPtVSsxnBVKlS/NPba+8Hq8+iYgmRtOpetVPXUc/zmY7GQk8miC2Nn8QQ+mVfwG+enN8TRPEAPpdY/8k/PTm9pnt+Y01fKIiJUWiIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCfOnHcf2o34VP5Z9Fz5x46z+1H/Dp/KJbV5KrfBQzOUYggjeNYte3bOzprzRv3fD4y0qLBQrB1DDp9x6RMlMQwRkvzWIJHaNxHUZB4XFZMwAuAdes6kFh7vKS1NgwBGoNvC4uL9U9Gq1TX+TyL6XB5XB3TYlXE6UlvbQ9l91x1dsxtubBqYa5cX5uUOt7agLZgfVNtx3GZuFxD02D02KsNxBsf8x2S1UtqLi0KsAKwBuLc2oANSo6+tfLqCylSf5Kl1NlWGt15Rqie1PCuyllRio3kKSB3kTP23s3k2zKOaej7p/pJLg+30Wr3v8gmVUvXpkejZ1KVSshvlorEtPAF7VKvsr8xlaw1EuyoLXYgC+6WXg1hWo1aiPa+RTobi2Y/0nenT1pkOvadEo+cfkruOPpantt8xnhPXFn0j+23zGdsVg6lO2dCt917a+Upae5ri0kkbQ/R+H0muf8Alf4km858zcHcdTw6Bg1VM684oGIOvSyHUdhAtJk8M6K6jEVSexKwPmRJS6dS3ckjkeolHZRbPoCJrPio4XvjK1ekS5SlTVganrXZmGm8gWHSfKbMmOUdLwbIS1LOMCIiRJCIiAIiIAiJ4YvFJTUu5so32BJ8AoJPhAPeJTsfxk4Ki+R+X3AhuQcA9wax7N09tncYmzqugxAQ9VVWp+RYWPnJ6Jc4IdyPGS1xMPB7VoVfqq1N+xKisfIGZcgTOleuqDM7KoHSxAHmZHHhHhR/9in4MD7xKJxw7RalUw9lDLydUlWDkXDU7G6ar06kETW6cM9bHDr4V9PIpeaqqYSWZMy23WReIpH0ZhNp0amlOqjHqVwT5b5lz5cxHDSotSmyKqBXViQxZsqsCQDYAXA7+6X+hxkPX5yYymoP2RkS3ZZ+dD6dOWIy/kLqJKOZx/jc3JOZp2rw+q0hmbGUz2Fqb+5bk+E2DwG4Q/r2EXEWtd3TQEXyMVzWOov1Suyl18tFlV6s4TRYZ83cdB/alX2KfyCfSF589ceGzKibQNYqclVFKtbQlRlYd4t7xOVcs7Z4Ndq9p703KpmGhvlv/NMYzL2Vh1qVArk5dScu82G4E6AnQX6Jcst4RTLCWWYyNY3BsZI7Hcmox61O7QaFbadUv+yMLs6pT5IU1oudDypzhz+MRp3G0wNp8D/1XNVW+QiwG8astirdWk010SjJM8+zrYSTi016ZDXF7dM7U6hUhlJBBBBG8EbjOjYQu6EfZJJ9kC59072m5b5MTSSRn8IKtOpSD2ALqbgbg2428ReRGwz9Gq97/IJj7XrkAL3nznpsU/R6ve3yCUuWbceky2Nemj6r+yM2QfTU/aEtNJ/pL/hJ8zSp7JPpqftCWakfpD/hJ8zSvpfl+v4LeuXxf6/lFVxJ9I3tt8xlg4SIzimEBYgm4GttBvmN+ooabVbHOHY3vppU00OkzKm1lT1qKk9junuZT8ZBR0xal5L29coyj+nKMOrhmFNLob5fuqSPEWbzvIzEbtx/7X/9pNYjhKtrDDp4183uVQZBYjFGoSzBQb7gEAA6PW53jKrXDiLL6lPmSNofo7f2nF/g0ur779Rm9Zor9Hc/ScX+DT+d+yb1mGXJujwIiJEkIiIAiIgHDCReP2DSrIadYvURt6u1x7xoe2SsTqeDjSZT6nFns4gDkWFvu1qgv2etPKrxX7OI0p1F7RWf8yZdYku5L2R7cPRobhvwAfBZq6MHw4ZQpJ9KhbQZhaxF9Lg9I0lcpbaxKjKuJrgdQrVAPjNw8aXBvEYqkjUHLClcmhoA9/tg9LAaWPWbduk3plSVYEEEggixBGhBB3G820y1x33MdsdMtjKxu0K2IF61RqpRSFL2ZwCdbNdWPgTbqkPTwFUm4U2OouXGnXrrJjB4SqyVCtCq65fWSkXUa9PNIPhrOlTbOIooio2gW2V6dNrW+zY2dLfdN7SxqK3/AKK8y4X3IjE8HsRU9VR4s35iR1bZ9XDkLWXLfcbqVNt9jYyxtwqxJFvRjtFDX3m0hKpxGJqXJZyNNSFVb9QGg8JVOMHvHOS2uU1tLGDwrEZdCPAr+Qmx+LjCYZsCHqbVr4dlqPehSqZTbNzSqWJJO+4B3yr0Nhaekct+6GbL5zLpUcgy5CB0Cmy+/NYn4dks/wDPLlkHfHhFjHC3FUiRSxeIchjbM6VOb0Zg6c07umRG1OEGMrAiriXYXvkYBlB7iuX3TEq1gB6rabhyY/w6CYzG+91A+6HynxJ18rSTilwiKbfLPCtijuKUnPUEF/JLAeM5wuUODyQQ2IuDYajpB/rO7Kq2UeAABJ7dNfGeRpsepOwXzee4eF5FNp5OyipRwSnJz1FVwnJ52yHUrmOW43HLukVTxPJj1tL7ic9z8fKZ2BxRdiCltL36Tu+zrbf1zbC+Emk+Ty7emsgnJcHpmIUqCcpNyL6EjdcdM8isbSxgpWupN+0DdI6tinqDmjKDvO//AH907ZdGG3kjTROxJ+DD2o12NgT0XA003zL2R9RU72+UTjOwH1mg+8Lj36ThcUx0srDrtYe4i8xqa16melKrNehf9g8cLs8o1KpmBDMultdReS9M/SG/DT5mmCcQdLoeabizEWI3WuDPbBYpGqXJIuMpJGYC1yPV13noEsrlCOy9lN1dk02/WPudVP0d/af/AMkw8SNBYWHcwHhlJXytJynSogZRWpEXJI5Vd5NzoxvvmHtNcOBc1Kf8DXP8l4sSaW62ROrMW9uWV/EE9vnUP5CeNHce/rI6ugA/GelXXXo6NOjxadKI0Pf2/kQJg8noeDav6O/9pxf4NLr++/XN6zRX6O/9pxf4NLq++3bN6zPLkvjwIiJEkIiIAiIgCIiAIiIAkBtLgbgaxY1MLTzNe7KuRrnecy2N+2TxMrW1uHmBoXDVw7a82kC5uOgleaD3kSUdWfhIy0/qIXEY5NnVBTp7RDU6Ys2FrHO66c0K9NC6ixBs15rvhRX2diG5TksbTzEsVpth3QFiSxC1dRqToGA7J78MeEGHxlXlaOHNNj67s/OqWFhdBzQQANbkmQDUmbmqrE9QUk+Qnp10R0ZlyefO6WrC4OmIwOzKKrWFavV1s1Kph6aOtxowtdW7RmmbT2lggq+lekCObyuHKgjsKkgjunrheCONqLdcHVI/eUL7nIMsnBng9tij6OihpU2POFU0mpDtyNmt/CNZxT7S+GS+olDuP4k/oV6nVoP6mLw7dnK5T5OBMj/4yofVUOP3GV/lM2JtvZeCpU0XGYLDYiuQSTSwy0wRe2Y6krvAvfylMxWwdmsSUwDUif8Ah4ysvkPVHgJZX1NslnT9yqyiqDw5b/tkha2BdfWRh3qRMYYe5tp4kCTtHYtEMFTG47DZiqgmstamCxCi6sFO8jpk/X4utpjRdoUK46q2FVGPZmGax7Yl1Si8TjgQ6ZyWYNP7FJp7GTeQCewWHnvnSvsodBYfxk+43lox3BXHUVL1cJQZVBLNSxKKAo3kmpydpV04R4O+VzWpkG28sunUbEEeMkraZHHXdHwyIxWxWP2j4gflaY+DwNek+ZCD0Wa4BB85OU9v4Nt2KZeyphyf5kP5T0cJU9TF4duzOUPk4HxhQpbyn9zkp2Y0yW37FU25Vr1GW6qoX7rZr99/hMVcVVG9Qe2x/KXBtg1jqqBh1o6P8rGYNfZNRfWpuvejD4iQnQ29SZKu+MYqOlEHRrk+tqe1rAdyzKWqW9VSe3S3nMsYOdhgh1e6QVEizvxZiCjf1teyxA/z8bz0wrjOoU3IP2bta3s2IPcbzjGVKaCzsfZzN/WR+F2oDUVQoCdy2v0aNYH3SDxB7smszWyPbFgmpbexIAGbeSbADOl98uC7JpUlFMojMtwzsisSw0fLcWCA3A0ubSoVKhRw4vdWDDRwLqQRpmYdHXLjTxi1AHB0fnDsLale8Ey2iKbeSq9tJYIraOxEYcxVRugqoUE9RFreIlUCWzBgLhiDfL0e1rNiBbm3+gOkyhbYUNXqFd2b/f3znUQSw0d6ebeUzZn6PAIxGKNjlNKmobKStwzEjMBYGxGnbN6XnyPswsnqsV7mI+Evuw9pbXoLeiuKZWUWz0qlVcu8FAwIHhMTpb3ybFcltg35E0jX4a7UuqVKJLA6Xw9dHJPRamy38pO4HjRakqpisFVUjTMGa57ctUA/zGRdEySvibRiU/BcZez3HOqtTP3XpP8AMoK++TuzOEGGxH1Fem56lcZh/DvlbhJcosU4vhknERIkhERAEREArvC3gwcaqr+s1aKi4ZUsUcG3rLpci2mtuyNl8CsFQAy4emzWF2dc5uBvGe+XwliiS1yxjJHRHOcHgMIn3F6/VH9J7BZzEiSwIiIBEbe4OYfGACuhJW+R1dkqJmtmyupBANhp2CVp+K2hfm43aCj7oxQI82Qn3y+RJKTXDIuKfKKfsvi3wNGotUrVr1EIZGxFZqmVgbhgp5twem0tzf6/3naQvCzAVq1ApQK57g5XZlVwL3UsoJXeDex3Qt3uw9lsjV3CrhjtCq9SjkNKndkK06bEsu43dhcg9gG+VnA7KxFY5Uw7uerJ+ZlrqbK2ihs2yqh7aWKw7qfOx90609gbUqm1PACiPv4jFU7DtyU7sZ6cLqq44i/seZKu6cviX3ImnxT4l1L1KdKiACTylTWw13Uw09ODXF9gS5WtSxmIa9vQUnp0F73cqzd+gt0Td+y8O9OjTp1HzuiKrPa2ZgAC1u0zKmKd+rOUvpsbYUacYbKG3FDsq3NoOhH2lr1Q3nmmM3FOqf2faWOp9jVVdR4ZRNjRKVJrhl7inyjVOK4udpC/J7QoVuoYnCj3stz7pHNxY7TrELXrYGjT+02Gp1DUPgVUHzm54k+9Z7ZX2K850o1rQ4l9mKL1P1iqQNS1Ygt/CgHkJTdr8BMNXqkbKVytOkrulTPla99KdR/7zcCjZbW3ze+Irqil3YKo1JJsB4zWT8J9lpWqlMJXRql1dqa5FqC+pKZrEHrI1nadWcrc5bjGHsUfZvFXia3KcqwwtgChqFGVyeglal18jvk1s7iZxtM83H0QpAJHJOwJ6rE6jtvJBeFuzKVQGns3M99XdaSkdoAB/KTa8ZtB+Zkq0AdBUAR8nbksbjwMulXc3qiiqM6ktMmeOw+LBgx/XMQtRehKFM0g3tsSSRu0W27fPLD8T2HQkaVVvcNUeqr6j1fRsFA8CZYNhbfxVbO9PkMTTVwpKcrRfXU2FVcrEA9YHaJbkNxut2Ho7NJTOVifxMthGDWyKHsvixwyXz0qQN9LZ6vmaxI8MsuWz8AKKLTSwRRYKqIqjwUADwmZErcm+SxRS4I/auyVrgBqlZLf8Ks9O/flIvPFODeFsA1BKlumqOVb/uqXMlonMs7hEPU4LYJtDg8Of+hT/pO7cHMIUFM4WhkU3VeSSwPWNND2yViNT9nNK9HnQohFCqLAaAdXnPSInCQiIgCIiAIiIAiIgCIiAIiIAiIgCIiAIiIAiIgCIiAcGcFZ2iARW3OD+HxSZa1MHTmuAM6X3lWtpulVHFVhb35fEW6r0vjkl/iWwunBYiyuVUJPLRCbG2BhsCjGija2ztz3drXtoLk7zuHTMnEbSbIzU6FWowAsmXky1yBvqWta99eqSUStybeWSUcLCOlJiVBIIJAJBtcdhtpO8ROEhERAEREAREQBERAEREAREQBERAEREAREhtrbXenUFJEBY8kQS2hD10puCACVsp9Y9el7GATMSstwpuFC0wGJQsHqWCoxw4LGw0Hp213ejPgp8J23GiC2V2OWqLc16qhQCLkjkxew0zDSAWaJXa/CNlYg015hqBwKlzdFzLlOWxJ1Nt4A1A3TpX4StkJSmLqU0D5jUBr8m3IrYcotgSGuPWGkAssSDr8IFUCyq3ouUNqnTa+RebziBYndYEGY9XhOwGYUMygEkirocvLElOZzlIoEg6XzLu3wCyRMDaWN5OnUZm5MJbnsAVN7eqL6no16T0yKqbWrKgcGm9qCu4FhTFSoQqelBIyXzsx1sq9ogFkiV1ttOfVanrQNQK1g/MdQ7+tYgqWKjdpvsdPKlt2uCuandjb0IUioUNIutU2JsM1kIFwDfUwCzxKzQ27U9GMyu5plnpCmUckBwCqsxbVlFlsbKGJO6/pszamIepSUqMrB85CFbZGqKWIY5l5wpgCxvdtdNALFERAEREAREQBERAEREAREQBERAEREAREQBERAEREATiIgCIiADERAEREACcGIgHM4iIBzERAOYiIAiIgCIiAIiIAiIgCIiAf/2Q=="
                  alt="Trading"
                  className="img-fluid tmx-hero-image"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

     


      
    </section>
     <AboutSection/>
      <FaqSection/>
      <FooterSection/>
     </>
  );
}

export default HeroSection;
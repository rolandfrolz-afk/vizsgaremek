const address= "/api/admin-booking"

async function getBookings() {
    try {
    const response = await fetch(address);
    const bookings = await response.json();
        //function calling with the day names
        //function calling with the hour and minutes (splitting)
        
        
        let container = document.querySelector("#bookings-wrapper")
        for (let i = 0; i < bookings.length; i++) {           
            const booking=bookings[i]
            let status_class=""
            if (booking.status==="Megerősítve") {
                status_class="confirmed"
            }
            else if(booking.status==="Függőben") {
                status_class="pending"
            }
            else if(booking.status==="Elutasítva") {
                status_class="cancelled"
            }

            let service_value=""
            for (const element of booking.services) {
                if (element=="Gumicsere") {
                    service_value="<p>Gumicsere</p>"
                }
                else if (element=="Kiegyensúlyozás") {
                    service_value+="<p>Kiegyensúlyozás</p>"
                    
                }
                else if (element=="Javítás"){
                    service_value+="<p>Javítás</p>"
                }
                else if (element=="Tárolás") {
                    service_value+="<p>Tárolás</p>"
                    
                }
                else if(element=="Értékesítés"){
                    service_value+="<p>Értékesítés</p>"
               }

            }

            let bookingDate = new Date(booking.appointment_date)
            let dayName = bookingDate.toLocaleDateString("hu-HU", { weekday: "long" });
            let hours = bookingDate.getHours().toString().padStart(2, '0');
            let minutes = bookingDate.getMinutes().toString().padStart(2, '0');
            let time = `${hours}:${minutes}`;
            let capDayName= dayName.charAt(0).toLocaleUpperCase()+dayName.slice(1)
            
            
                
            const date = booking.appointment_date;
            const index = date.indexOf("-");

            const day = date.slice(0, index);    // "2026.11.24"
            const sliced_hour = date.slice(index + 1);  // "09:00"
                 
                
            

            container.innerHTML +=
            `<div class="booking-card">
                    

                    <div class="id-status-wrapper">
                        <span class="booking-id">${booking.id}</span>
                        <p class="status ${status_class}">${booking.status}</p>
                    </div>

                    <div class="main-data-wrapper">

                        <div class="date-user-car-wrapper">
                            <div class="date-data">
                                <p class="date">${day}-${sliced_hour}</p>
                                <p class="day-name">${capDayName}</p>    
                                <p class="time">${time}</p>
                            </div>
    
                            <div class="user-car-data">
        
                                <div class="user-data">
                                    <p class="data-title">Ügyfél</p>
                                    <h3>${booking.user.last_name} ${booking.user.first_name}</h3>
                                    <p>${booking.user.phone_number}</p>
                                    <p>${booking.user.email}</p>
                                </div>
        
                                <div class="car-data">
                                    <p class="data-title">Autó</p>
                                    <div>
                                        <p class="plate-number">${booking.car.plate_number}</p>
                                        <h3>${booking.car.brand} ${booking.car.model}</h3>
                                        <p>${booking.car.model_year}</p>
    
                                    </div>
                                </div>
        
                            </div>

                        </div>

                        <div class="service-data">
                            <p class="data-title">Szolgáltatások</p>
                            <div>
                                ${service_value}
                                
                            </div>

                        </div>

                        <div class="accept-cancel-btn-wrapper">
                            <button class="accept-btn" id="id-accept-btn">✅</button>
                            <button class="cancel-btn" id="id-cancel-btn">❌</button>
                        </div>
                    </div>
                    
                    <div class="booked-at-wrapper">
                        <p class="booked-at-title">Leadva</p>
                        <p class="booked-at-time">${booking.booked_at}</p>
                    </div>

                </div>`


            
        }




    
    } catch (error) {
        console.error("Error fetching bookings:", error);
    }



    
}

getBookings();
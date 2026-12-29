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
                
            

            container.innerHTML +=
            `<div class="booking-card">
                    

                    <div class="id-status-wrapper">
                        <span class="booking-id">${booking.id}</span>
                        <p class="status ${status_class}">${booking.status}</p>
                    </div>

                    <div class="main-data-wrapper">

                        <div class="date-user-car-wrapper">
                            <div class="date-data">
                                <p class="date">${booking.appointment_date}</p>
                                <p class="day-name">Kedd</p>    
                                <p class="time">10:00</p>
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
                                <p>Gumicsere</p>
                                <p>Kiegyensúlyozás</p>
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
// Booking Wizard - Multi-step passenger details collection
class BookingWizard {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 5;
        this.selectedFlight = null;
        this.passengers = [];
        this.contactInfo = {};
    }

    init(flight) {
        this.selectedFlight = flight;
        this.passengers = [];
        this.currentStep = 1;
        this.contactInfo = {};
        
        // Generate passenger array based on count
        const passengerCount = parseInt(flight.passengers) || 1;
        for (let i = 0; i < passengerCount; i++) {
            this.passengers.push({
                passengerNumber: i + 1,
                title: '',
                firstName: '',
                middleName: '',
                lastName: '',
                dateOfBirth: '',
                age: null,
                gender: '',
                nationality: 'Indian',
                idType: '',
                idNumber: '',
                idExpiry: '',
                passportCountry: '',
                passengerType: 'ADULT',
                seatClass: flight.classType || 'ECONOMY',
                mealPreference: '',
                mealCode: '',
                specialAssistance: false,
                wheelchairRequired: false,
                medicalEquipment: false
            });
        }
        
        this.showStep(1);
    }

    showStep(stepNumber) {
        this.currentStep = stepNumber;
        const modalContent = document.getElementById('wizardContent');
        
        // Update progress indicators
        document.querySelectorAll('.wizard-step').forEach((step, index) => {
            if (index + 1 < stepNumber) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index + 1 === stepNumber) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
        
        // Render current step content
        switch (stepNumber) {
            case 1:
                modalContent.innerHTML = this.renderFlightSummary();
                break;
            case 2:
                modalContent.innerHTML = this.renderPassengerForms();
                break;
            case 3:
                modalContent.innerHTML = this.renderContactInfo();
                break;
            case 4:
                modalContent.innerHTML = this.renderReview();
                break;
            case 5:
                modalContent.innerHTML = this.renderPayment();
                break;
        }
    }

    renderFlightSummary() {
        const flight = this.selectedFlight;
        const total = (flight.price * flight.passengers).toLocaleString();
        
        return `
            <div class="wizard-step-content">
                <h3>Flight Details</h3>
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin: 1rem 0;">
                    <div class="flight-route" style="margin-bottom: 1rem;">
                        <div class="city">${flight.from}</div>
                        <div class="arrow">→</div>
                        <div class="city">${flight.to}</div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:1rem;">
                        <div><div class="detail-label">Airline</div><div class="detail-value">${flight.airline}</div></div>
                        <div><div class="detail-label">Flight</div><div class="detail-value">${flight.id}</div></div>
                        <div><div class="detail-label">Date</div><div class="detail-value">${new Date(flight.date).toLocaleDateString()}</div></div>
                        <div><div class="detail-label">Departure</div><div class="detail-value">${flight.departTime}</div></div>
                        <div><div class="detail-label">Arrival</div><div class="detail-value">${flight.arriveTime}</div></div>
                        <div><div class="detail-label">Duration</div><div class="detail-value">${flight.duration}</div></div>
                        <div><div class="detail-label">Passengers</div><div class="detail-value">${flight.passengers}</div></div>
                        <div><div class="detail-label">Total Amount</div><div class="detail-value" style="color:var(--success); font-size:1.25rem;">₹${total}</div></div>
                    </div>
                </div>
                <div class="wizard-navigation">
                    <button class="btn btn-secondary" onclick="bookingWizard.closeWizard()">Cancel</button>
                    <button class="btn btn-primary" onclick="bookingWizard.nextStep()">Proceed to Passenger Details</button>
                </div>
            </div>
        `;
    }

    renderPassengerForms() {
        let html = `
            <div class="wizard-step-content">
                <h3>Passenger Details</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Please provide details for all passengers</p>
        `;
        
        this.passengers.forEach((passenger, index) => {
            html += `
                <div class="passenger-form-card" style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin-bottom: 1rem;">
                    <h4 style="margin-bottom: 1rem; color: var(--primary);">Passenger ${index + 1}</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        
                        <div class="form-group">
                            <label>Title *</label>
                            <select id="title_${index}" required onchange="bookingWizard.updatePassengerField(${index}, 'title', this.value)">
                                <option value="">Select</option>
                                <option value="Mr" ${passenger.title === 'Mr' ? 'selected' : ''}>Mr</option>
                                <option value="Ms" ${passenger.title === 'Ms' ? 'selected' : ''}>Ms</option>
                                <option value="Mrs" ${passenger.title === 'Mrs' ? 'selected' : ''}>Mrs</option>
                                <option value="Master" ${passenger.title === 'Master' ? 'selected' : ''}>Master</option>
                                <option value="Miss" ${passenger.title === 'Miss' ? 'selected' : ''}>Miss</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>First Name *</label>
                            <input type="text" id="firstName_${index}" value="${passenger.firstName}" required 
                                   onchange="bookingWizard.updatePassengerField(${index}, 'firstName', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>Middle Name</label>
                            <input type="text" id="middleName_${index}" value="${passenger.middleName}" 
                                   onchange="bookingWizard.updatePassengerField(${index}, 'middleName', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>Last Name *</label>
                            <input type="text" id="lastName_${index}" value="${passenger.lastName}" required 
                                   onchange="bookingWizard.updatePassengerField(${index}, 'lastName', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>Date of Birth *</label>
                            <input type="date" id="dateOfBirth_${index}" value="${passenger.dateOfBirth}" required 
                                   max="${new Date().toISOString().split('T')[0]}"
                                   onchange="bookingWizard.updatePassengerDOB(${index}, this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>Age</label>
                            <input type="number" id="age_${index}" value="${passenger.age || ''}" readonly style="background: var(--bg-light);">
                        </div>
                        
                        <div class="form-group">
                            <label>Gender *</label>
                            <select id="gender_${index}" required onchange="bookingWizard.updatePassengerField(${index}, 'gender', this.value)">
                                <option value="">Select</option>
                                <option value="MALE" ${passenger.gender === 'MALE' ? 'selected' : ''}>Male</option>
                                <option value="FEMALE" ${passenger.gender === 'FEMALE' ? 'selected' : ''}>Female</option>
                                <option value="OTHER" ${passenger.gender === 'OTHER' ? 'selected' : ''}>Other</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Nationality *</label>
                            <input type="text" id="nationality_${index}" value="${passenger.nationality}" required 
                                   onchange="bookingWizard.updatePassengerField(${index}, 'nationality', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>ID Type *</label>
                            <select id="idType_${index}" required onchange="bookingWizard.updatePassengerField(${index}, 'idType', this.value)">
                                <option value="">Select</option>
                                <option value="AADHAAR" ${passenger.idType === 'AADHAAR' ? 'selected' : ''}>Aadhaar Card</option>
                                <option value="PASSPORT" ${passenger.idType === 'PASSPORT' ? 'selected' : ''}>Passport</option>
                                <option value="VOTER_ID" ${passenger.idType === 'VOTER_ID' ? 'selected' : ''}>Voter ID</option>
                                <option value="DRIVING_LICENSE" ${passenger.idType === 'DRIVING_LICENSE' ? 'selected' : ''}>Driving License</option>
                                <option value="PAN_CARD" ${passenger.idType === 'PAN_CARD' ? 'selected' : ''}>PAN Card</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>ID Number *</label>
                            <input type="text" id="idNumber_${index}" value="${passenger.idNumber}" required 
                                   onchange="bookingWizard.updatePassengerField(${index}, 'idNumber', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>ID Expiry ${passenger.idType === 'PASSPORT' ? '*' : ''}</label>
                            <input type="date" id="idExpiry_${index}" value="${passenger.idExpiry}" 
                                   min="${new Date().toISOString().split('T')[0]}"
                                   ${passenger.idType === 'PASSPORT' ? 'required' : ''}
                                   onchange="bookingWizard.updatePassengerField(${index}, 'idExpiry', this.value)">
                        </div>
                        
                        <div class="form-group">
                            <label>Meal Preference *</label>
                            <select id="mealPreference_${index}" required onchange="bookingWizard.updatePassengerMeal(${index}, this.value)">
                                <option value="">Select</option>
                                <option value="VEGETARIAN" ${passenger.mealPreference === 'VEGETARIAN' ? 'selected' : ''}>Vegetarian</option>
                                <option value="NON_VEGETARIAN" ${passenger.mealPreference === 'NON_VEGETARIAN' ? 'selected' : ''}>Non-Vegetarian</option>
                                <option value="VEGAN" ${passenger.mealPreference === 'VEGAN' ? 'selected' : ''}>Vegan</option>
                                <option value="JAIN" ${passenger.mealPreference === 'JAIN' ? 'selected' : ''}>Jain</option>
                                <option value="NONE" ${passenger.mealPreference === 'NONE' ? 'selected' : ''}>No Meal</option>
                            </select>
                        </div>
                        
                    </div>
                    
                    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="specialAssistance_${index}" ${passenger.specialAssistance ? 'checked' : ''}
                                   onchange="bookingWizard.updatePassengerField(${index}, 'specialAssistance', this.checked)">
                            <span>Requires special assistance</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-top: 0.5rem;">
                            <input type="checkbox" id="wheelchairRequired_${index}" ${passenger.wheelchairRequired ? 'checked' : ''}
                                   onchange="bookingWizard.updatePassengerField(${index}, 'wheelchairRequired', this.checked)">
                            <span>Wheelchair required</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer; margin-top: 0.5rem;">
                            <input type="checkbox" id="medicalEquipment_${index}" ${passenger.medicalEquipment ? 'checked' : ''}
                                   onchange="bookingWizard.updatePassengerField(${index}, 'medicalEquipment', this.checked)">
                            <span>Traveling with medical equipment</span>
                        </label>
                    </div>
                </div>
            `;
        });
        
        html += `
                <div class="wizard-navigation">
                    <button class="btn btn-secondary" onclick="bookingWizard.previousStep()">Back</button>
                    <button class="btn btn-primary" onclick="bookingWizard.validatePassengersAndNext()">Continue to Contact Info</button>
                </div>
            </div>
        `;
        
        return html;
    }

    renderContactInfo() {
        return `
            <div class="wizard-step-content">
                <h3>Contact Information</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">We'll send booking confirmation to these details</p>
                
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        <div class="form-group">
                            <label>Contact Email *</label>
                            <input type="email" id="contactEmail" value="${this.contactInfo.email || ''}" required 
                                   placeholder="your.email@example.com">
                        </div>
                        
                        <div class="form-group">
                            <label>Contact Phone *</label>
                            <input type="tel" id="contactPhone" value="${this.contactInfo.phone || ''}" required 
                                   placeholder="+91-XXXXXXXXXX">
                        </div>
                        
                        <div class="form-group">
                            <label>Emergency Contact Name *</label>
                            <input type="text" id="emergencyName" value="${this.contactInfo.emergencyName || ''}" required 
                                   placeholder="Full Name">
                        </div>
                        
                        <div class="form-group">
                            <label>Emergency Contact Phone *</label>
                            <input type="tel" id="emergencyPhone" value="${this.contactInfo.emergencyPhone || ''}" required 
                                   placeholder="+91-XXXXXXXXXX">
                        </div>
                    </div>
                </div>
                
                <div class="wizard-navigation">
                    <button class="btn btn-secondary" onclick="bookingWizard.previousStep()">Back</button>
                    <button class="btn btn-primary" onclick="bookingWizard.validateContactAndNext()">Review Booking</button>
                </div>
            </div>
        `;
    }

    renderReview() {
        const flight = this.selectedFlight;
        const baseFare = flight.price * flight.passengers;
        const taxes = Math.round(baseFare * 0.18); // 18% GST
        const convenienceFee = 100;
        const total = baseFare + taxes + convenienceFee;
        
        let html = `
            <div class="wizard-step-content">
                <h3>Review Your Booking</h3>
                
                <!-- Flight Summary -->
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin: 1rem 0;">
                    <h4 style="margin-bottom: 1rem;">Flight Details</h4>
                    <div class="flight-route" style="margin-bottom: 1rem;">
                        <div class="city">${flight.from}</div>
                        <div class="arrow">→</div>
                        <div class="city">${flight.to}</div>
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.5rem;">
                        <div><span class="detail-label">Date:</span> ${new Date(flight.date).toLocaleDateString()}</div>
                        <div><span class="detail-label">Time:</span> ${flight.departTime}</div>
                        <div><span class="detail-label">Flight:</span> ${flight.airline} ${flight.id}</div>
                    </div>
                </div>
                
                <!-- Passengers Summary -->
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin: 1rem 0;">
                    <h4 style="margin-bottom: 1rem;">Passengers</h4>
        `;
        
        this.passengers.forEach((p, i) => {
            html += `
                <div style="padding: 0.75rem; background: var(--bg-white); border-radius: .5rem; margin-bottom: 0.5rem;">
                    <strong>${i + 1}. ${p.title} ${p.firstName} ${p.middleName} ${p.lastName}</strong>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.5rem; margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                        <div>DOB: ${new Date(p.dateOfBirth).toLocaleDateString()}</div>
                        <div>Age: ${p.age}</div>
                        <div>Gender: ${p.gender}</div>
                        <div>ID: ${p.idType} - ${p.idNumber}</div>
                        <div>Meal: ${p.mealPreference}</div>
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
                
                <!-- Contact Info -->
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin: 1rem 0;">
                    <h4 style="margin-bottom: 1rem;">Contact Information</h4>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                        <div><span class="detail-label">Email:</span> ${this.contactInfo.email}</div>
                        <div><span class="detail-label">Phone:</span> ${this.contactInfo.phone}</div>
                        <div><span class="detail-label">Emergency Contact:</span> ${this.contactInfo.emergencyName}</div>
                        <div><span class="detail-label">Emergency Phone:</span> ${this.contactInfo.emergencyPhone}</div>
                    </div>
                </div>
                
                <!-- Fare Breakdown -->
                <div style="background: var(--bg-light); padding: 1.5rem; border-radius: .5rem; margin: 1rem 0;">
                    <h4 style="margin-bottom: 1rem;">Fare Breakdown</h4>
                    <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                        <span>Base Fare (${flight.passengers} passenger${flight.passengers > 1 ? 's' : ''})</span>
                        <span>₹${baseFare.toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                        <span>Taxes & Fees (18% GST)</span>
                        <span>₹${taxes.toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
                        <span>Convenience Fee</span>
                        <span>₹${convenienceFee}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 1rem 0; font-size: 1.25rem; font-weight: bold; color: var(--success);">
                        <span>Total Amount</span>
                        <span>₹${total.toLocaleString()}</span>
                    </div>
                </div>
                
                <div class="wizard-navigation">
                    <button class="btn btn-secondary" onclick="bookingWizard.previousStep()">Back</button>
                    <button class="btn btn-primary" onclick="bookingWizard.nextStep()">Proceed to Payment</button>
                </div>
            </div>
        `;
        
        return html;
    }

    renderPayment() {
        return `
            <div class="wizard-step-content">
                <h3>Payment</h3>
                <form class="payment-form" onsubmit="bookingWizard.processPayment(event)">
                    <div class="form-group">
                        <label>Card Holder Name *</label>
                        <input type="text" placeholder="John Doe" required>
                    </div>
                    <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label>Card Number *</label>
                            <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" required>
                        </div>
                        <div class="form-group">
                            <label>Expiry *</label>
                            <input type="text" placeholder="MM/YY" maxlength="5" required>
                        </div>
                        <div class="form-group">
                            <label>CVV *</label>
                            <input type="text" placeholder="123" maxlength="3" required>
                        </div>
                    </div>
                    <div style="padding: 1rem; background: var(--warning); color: #fff; border-radius: .5rem; margin: 1rem 0;">
                        <strong>Demo Mode:</strong> This is a simulated payment. No real transaction will occur.
                    </div>
                    <div class="wizard-navigation">
                        <button type="button" class="btn btn-secondary" onclick="bookingWizard.previousStep()">Back</button>
                        <button type="submit" class="btn btn-primary">Complete Payment</button>
                    </div>
                </form>
            </div>
        `;
    }

    updatePassengerField(index, field, value) {
        this.passengers[index][field] = value;
    }

    updatePassengerDOB(index, dob) {
        this.passengers[index].dateOfBirth = dob;
        
        // Calculate age
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        this.passengers[index].age = age;
        
        // Update passenger type based on age
        if (age < 2) {
            this.passengers[index].passengerType = 'INFANT';
        } else if (age < 12) {
            this.passengers[index].passengerType = 'CHILD';
        } else {
            this.passengers[index].passengerType = 'ADULT';
        }
        
        // Update UI
        const ageInput = document.getElementById(`age_${index}`);
        if (ageInput) ageInput.value = age;
    }

    updatePassengerMeal(index, preference) {
        this.passengers[index].mealPreference = preference;
        // Map meal codes
        const mealCodes = {
            'VEGETARIAN': 'VGML',
            'NON_VEGETARIAN': 'NVML',
            'VEGAN': 'VGNL',
            'JAIN': 'JNML',
            'NONE': 'NONE'
        };
        this.passengers[index].mealCode = mealCodes[preference] || '';
    }

    validatePassengersAndNext() {
        const showToastFn = window.showToast || console.error;
        
        // Validate all required passenger fields
        for (let i = 0; i < this.passengers.length; i++) {
            const p = this.passengers[i];
            
            if (!p.title || !p.firstName || !p.lastName || !p.dateOfBirth || 
                !p.gender || !p.nationality || !p.idType || !p.idNumber || !p.mealPreference) {
                showToastFn(`Please fill all required fields for Passenger ${i + 1}`, 'error');
                return;
            }
            
            // Validate passport expiry if passport is selected
            if (p.idType === 'PASSPORT' && !p.idExpiry) {
                showToastFn(`Please provide passport expiry date for Passenger ${i + 1}`, 'error');
                return;
            }
            
            // Validate age
            if (!p.age || p.age < 0) {
                showToastFn(`Please enter a valid date of birth for Passenger ${i + 1}`, 'error');
                return;
            }
        }
        
        this.nextStep();
    }

    validateContactAndNext() {
        const showToastFn = window.showToast || console.error;
        
        const email = document.getElementById('contactEmail');
        const phone = document.getElementById('contactPhone');
        const emergencyName = document.getElementById('emergencyName');
        const emergencyPhone = document.getElementById('emergencyPhone');
        
        if (!email || !phone || !emergencyName || !emergencyPhone) {
            showToastFn('Contact form elements not found', 'error');
            return;
        }
        
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const emergencyNameValue = emergencyName.value.trim();
        const emergencyPhoneValue = emergencyPhone.value.trim();
        
        if (!emailValue || !phoneValue || !emergencyNameValue || !emergencyPhoneValue) {
            showToastFn('Please fill all contact information fields', 'error');
            return;
        }
        
        // Basic email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
            showToastFn('Please enter a valid email address', 'error');
            return;
        }
        
        this.contactInfo = { 
            email: emailValue, 
            phone: phoneValue, 
            emergencyName: emergencyNameValue, 
            emergencyPhone: emergencyPhoneValue 
        };
        this.nextStep();
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.showStep(this.currentStep + 1);
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.showStep(this.currentStep - 1);
        }
    }

    async processPayment(event) {
        event.preventDefault();
        
        const modalContent = document.getElementById('wizardContent');
        modalContent.innerHTML = '<div class="spinner" style="margin: 3rem auto;"></div><p style="text-align:center;">Processing payment...</p>';
        
        // Simulate payment processing
        setTimeout(async () => {
            try {
                // Check if user is logged in
                const user = window.currentUser || (window.auth && window.auth.currentUser);
                if (!user) {
                    throw new Error('User not logged in. Please login and try again.');
                }
                
                // Check if Supabase is initialized
                if (!window.supabaseClient) {
                    throw new Error('Database connection not available. Please refresh the page.');
                }
                
                // Generate PNR
                const pnr = 'PNR' + Date.now();
                
                // Prepare booking data
                const bookingData = await this.createBookingData(pnr);
                
                // Save to Supabase
                const result = await saveBookingToSupabase(bookingData, this.passengers);
                
                if (!result || !result.booking) {
                    throw new Error('Failed to save booking');
                }
                
                // Show success
                modalContent.innerHTML = `
                    <div class="success-animation" style="text-align: center; padding: 2rem;">
                        <div class="checkmark" style="width: 80px; height: 80px; margin: 0 auto 1rem; background: var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; animation: scaleIn 0.5s ease;">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="#fff"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                        </div>
                        <h2 style="color: var(--success);">Booking Successful!</h2>
                        <p style="color: var(--text-secondary); margin: 1rem 0;">Your flight has been booked successfully.</p>
                        <p style="margin: 1rem 0; font-size: 1.5rem;">PNR: <strong style="color: var(--primary);">${pnr}</strong></p>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Confirmation email will be sent to ${this.contactInfo.email}</p>
                        <button class="btn btn-primary" style="margin-top: 2rem;" onclick="bookingWizard.closeWizardAndRefresh()">View My Bookings</button>
                    </div>
                `;
                
                const showToastFn = window.showToast || console.log;
                showToastFn('Booking confirmed successfully!', 'success');
            } catch (error) {
                console.error('[ERROR] Booking error:', error);
                const errorMessage = error.message || 'Booking failed. Please try again.';
                const showToastFn = window.showToast || console.error;
                
                modalContent.innerHTML = `
                    <div style="text-align: center; padding: 2rem;">
                        <div style="width: 80px; height: 80px; margin: 0 auto 1rem; background: var(--error); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="#fff"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                        </div>
                        <h2 style="color: var(--error);">Booking Failed</h2>
                        <p style="color: var(--text-secondary); margin: 1rem 0;">${errorMessage}</p>
                        <p style="color: var(--text-secondary); font-size: 0.875rem; margin: 1rem 0;">Please check your connection and try again. If the problem persists, contact support.</p>
                        <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                            <button class="btn btn-secondary" onclick="bookingWizard.previousStep()">Go Back</button>
                            <button class="btn btn-primary" onclick="bookingWizard.retryPayment()">Try Again</button>
                        </div>
                    </div>
                `;
                
                showToastFn(errorMessage, 'error');
            }
        }, 1500);
    }

    async createBookingData(pnr) {
        const flight = this.selectedFlight;
        const user = window.currentUser || (window.auth && window.auth.currentUser);
        
        if (!user) {
            throw new Error('User not logged in');
        }
        
        const baseFare = flight.price * flight.passengers;
        const taxes = Math.round(baseFare * 0.18);
        const convenienceFee = 100;
        const totalAmount = baseFare + taxes + convenienceFee;
        
        return {
            pnr: pnr,
            userId: user.uid,
            userEmail: user.email,
            flightNumber: flight.id,
            airline: flight.airline,
            origin: flight.from,
            destination: flight.to,
            departureTime: `${flight.date}T${flight.departTime}:00`,
            arrivalTime: `${flight.date}T${flight.arriveTime}:00`,
            seatClass: flight.classType || 'ECONOMY',
            passengerCount: flight.passengers,
            baseFare: baseFare,
            taxes: taxes,
            convenienceFee: convenienceFee,
            totalAmount: totalAmount,
            paymentStatus: 'COMPLETED',
            bookingStatus: 'CONFIRMED',
            contactEmail: this.contactInfo.email,
            contactPhone: this.contactInfo.phone,
            emergencyContactName: this.contactInfo.emergencyName,
            emergencyContactPhone: this.contactInfo.emergencyPhone,
            createdAt: new Date().toISOString()
        };
    }

    retryPayment() {
        // Retry payment without event parameter
        this.showStep(5); // Go back to payment step
    }

    closeWizard() {
        const modal = document.getElementById('bookingWizardModal');
        modal.classList.remove('active');
        // Reset wizard state
        this.currentStep = 1;
        this.passengers = [];
        this.contactInfo = {};
    }

    closeWizardAndRefresh() {
        this.closeWizard();
        if (typeof loadUserBookings === 'function') {
            loadUserBookings();
        }
        const resultsDiv = document.getElementById('flightResults');
        if (resultsDiv) {
            resultsDiv.innerHTML = '';
        }
    }
}

// Global wizard instance
const bookingWizard = new BookingWizard();

/* Global Variables */
var avatarPhoto = document.getElementById('avatarPhoto');
var fullName = document.getElementById('fullName');
var phoneNumber = document.getElementById('phoneNumber');
var emailAdress = document.getElementById('emailAdress');
var userAdress = document.getElementById('userAdress');
var userGroup = document.getElementById('userGroup');
var userNotes = document.getElementById('userNotes');
var userStatus = document.getElementsByName('userStatus');
var contactsContainer = document.getElementById('contactsContainer');
var emptyContactsMessege = document.getElementById("emptyContactsMessege");
var totalContactsHeader = document.getElementById('totalContactsHeader');
var totalContactsBody = document.getElementById('totalContactsBody');
var totalFavouritesContacts = document.getElementById('totalFavouritesContacts');
var totalEmergencyContacts = document.getElementById('totalEmergencyContacts');
// Current Index Variable
var currentSelectedIndexOfContact;
// Save Contacts Button
var saveContact = document.getElementById('saveContact');
// Update Conatcts Button
var updateContact = document.getElementById('updateContact');
// Search Contacts
var searchContacts = document.getElementById('searchContacts');
// favorites Contacts Container
var favoritesContactsContainer = document.getElementById('favoritesContactsContainer');
var favoritesContactsContainerxl = document.getElementById('favoritesContactsContainerxl');
// emergency Contacts Container
var emergencyContactsContainer = document.getElementById('emergencyContactsContainer');
var emergencyContactsContainerxl = document.getElementById('emergencyContactsContainerxl');
// Regex for Inputs Validations
var regex = {
    fullName: /^[A-Za-z]+( [A-Za-z]+){1,2}$/,
    phoneNumber: /^(\+?20|0)?1[0-2,5][0-9]{8}$/,
    emailAdress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    address: /^[a-zA-Z0-9\s,'\-\.\/#()]{5,100}$/,
    group: /./
}
// Array of all Contacts
var allContacts = [];
// Array of all Favourite Contacts
var isFavouriteArray = [];
// Array of all Emergency Contacts
var isEmergencyArray = [];
// Get the allContacts thats in my Local Storage if not Found will Return Empty Array
allContacts = JSON.parse(localStorage.getItem('allContacts')) || [];
isFavouriteArray = JSON.parse(localStorage.getItem('isFavouriteArray')) || [];
isEmergencyArray = JSON.parse(localStorage.getItem('isEmergencyArray')) || [];
if (allContacts.length === 0) {
    emptyContactsMessege.classList.remove('d-none');
    emptyContactsMessege.classList.add('d-flex');
} else {
    emptyContactsMessege.classList.remove('d-flex');
    emptyContactsMessege.classList.add('d-none');
    contactsContainer.classList.remove('d-flex');
    onDisplayContacts(allContacts);
}


/* ------------------- Functions ----------------------- */

/**
 * This Function Adds a New Contact to the List
 * @returns 
 *  */
function onAddContact() {
    if (!isFormValid()) return;
    var newContact = {
        photo: `./images/${avatarPhoto.files[0]?.name || 'avatar-1.jpg'}`,
        name: fullName.value,
        number: phoneNumber.value,
        emailAddr: emailAdress.value,
        userAddr: userAdress.value,
        group: userGroup.value,
        notes: userNotes.value,
        userStatus: getUserStatus(),
        contactStatus: getContactStatus()
    }
    allContacts.push(newContact);
    localStorage.setItem('allContacts', JSON.stringify(allContacts));
    contactsContainer.classList.remove('d-flex');
    totalContactsHeader.innerHTML = allContacts.length;
    totalContactsBody.innerHTML = allContacts.length;
    totalFavouritesContacts.innerHTML = isFavouriteArray.length;
    totalEmergencyContacts.innerHTML = isEmergencyArray.length;
    addContactStatus(allContacts);
    updateFavEmergArrays();
    onDisplayContacts(allContacts);
    resetInputs();
    const modalElement = document.getElementById('formModal');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
    Swal.fire({
        title: "Success!",
        icon: "success",
        draggable: true
    });
}


/**
 * This Function Displays The Contact List to the User
 * @param {*} arr 
 * @returns 
 *  */
function onDisplayContacts(arr, highlightedSearchTerm) {
    var contactsInnerHtmlContainer = '';
    for (var i = 0; i < arr.length; i++) {
        contactsInnerHtmlContainer += `
                        <div id="contactInfo" class="border border-1 rounded-4 bg-white shadow-sm">
                        <!-- Top -->
                        <div class="d-flex flex-column gap-3 p-3">
                            <!-- Icon - Name - PhoneNumber -->
                            <div class="d-flex gap-2">
                                <div id="contactIcon"
                                    class="d-flex justify-content-center align-items-center bg-indigo-500 bg-gradient p-3 rounded-3 text-white inter-600">
                                    ${arr[i].name.split(' ')[0][0] + arr[i].name.split(' ')[1][0]}</div>
                                <div class="d-flex flex-column justify-content-start">
                                    <h3 id="contactName" class="inter-600 fs-6">${highlightedSearchTerm ? arr[i].name.replace(searchContacts.value, highlightedSearchTerm) : arr[i].name}</h3>
                                    <div class="d-flex gap-2 justify-content-center align-items-center">
                                        <div
                                            class="contact-phone-icon d-flex justify-content-center align-items-center bg-blue-200 p-2 rounded-3">
                                            <i class="fa-solid fa-phone text-blue-600 smaller"></i>
                                        </div>
                                        <span id="contactPhone" class="small inter-400 text-gray-500">${arr[i].number}</span>
                                    </div>
                                </div>
                            </div>
                            <!-- Email - Location -->
                            <div class="d-flex flex-column justify-content-start gap-2">
                                <!-- Email -->
                                <div class="d-flex gap-2">
                                    <div
                                        class="contact-phone-icon d-flex justify-content-center align-items-center bg-blue-200 p-2 rounded-3">
                                        <i class="fa-solid fa-envelope text-blue-600 smaller"></i>
                                    </div>
                                    <span id="contactEmail"
                                        class="small inter-400 text-gray-600">${arr[i].emailAddr}</span>
                                </div>
                                <!-- Location -->
                                <div class="d-flex gap-2">
                                    <div
                                        class="contact-phone-icon d-flex justify-content-center align-items-center bg-green-200 p-2 rounded-3">
                                        <i class="fa-solid fa-location-dot text-green-600 smaller"></i>
                                    </div>
                                    <span id="contactLocation" class="small inter-400 text-gray-600">${arr[i].userAddr}</span>
                                </div>
                            </div>
                            <!-- Group -->
                            <div>
                                <span id="contactGroup"
                                    class="bg-indigo-100 text-indigo-600 smaller px-2 py-1 rounded-2">${arr[i].group}</span>
                            </div>
                        </div>
                        <!-- Footer -->
                        <div class="bg-gray-200 border border-top border-1 p-3 rounded-bottom-4">
                            <div class="d-flex justify-content-between">
                                <!-- Phone - Email Icons -->
                                <div class="d-flex gap-2">
                                    <!-- Phone Icone -->
                                    <a href="tel:${arr[i].number}">
                                        <div class="bg-green-100 rounded-2 p-2"><i
                                                class="fa-solid fa-phone text-green-500"></i></div>
                                    </a>
                                    <!-- E-mail Icon -->
                                    <a href="mailto:${arr[i].emailAddr}">
                                        <div class="bg-indigo-100 rounded-2 p-2"><i
                                                class="fa-solid fa-envelope text-indigo-500"></i></div>
                                    </a>
                                </div>
                                <!-- Star - Heart - Edit - Del -->
                                <div class="d-flex gap-2">
                                    <!-- Star -->
                                    <button onclick="onToggleFavourites(${arr.indexOf(allContacts[i])})" class="btn btn-hover p-0">
                                        <div class="rounded-2 p-2">
                                            <i class="fa-regular fa-star ${arr[i].contactStatus.includes('isFavourite') ? 'text-warning' : 'text-gray-600'} star-hover"></i>
                                        </div>
                                    </button>
                                    <!-- Emergency -->
                                    <button  onclick="onToggleEmergency(${arr.indexOf(allContacts[i])})" class="btn btn-hover p-0">
                                        <div class="rounded-2 p-2">
                                            <i class="fa-regular fa-heart ${arr[i].contactStatus.includes('isEmergency') ? 'text-danger' : 'text-gray-600'} red-hover"></i>
                                        </div>
                                    </button>
                                    <!-- Edit -->
                                    <button onclick = "onDisplaySelectedContact(${arr.indexOf(allContacts[i])})" class="btn btn-hover p-0" data-bs-toggle="modal" data-bs-target="#formModal">
                                        <div class="rounded-2 p-2">
                                            <i class="fa-solid fa-pen text-gray-600 edit-hover"></i>
                                        </div>
                                    </button>
                                    <!-- Del -->
                                    <button onclick = "onDeleteSelectedContact(${arr.indexOf(allContacts[i])})" class="btn btn-hover p-0">
                                        <div class="rounded-2 p-2">
                                            <i class="fa-solid fa-trash text-gray-600 red-hover"></i>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>`
    }
    contactsContainer.innerHTML = contactsInnerHtmlContainer;
    totalContactsHeader.innerHTML = allContacts.length;
    totalContactsBody.innerHTML = allContacts.length;
    totalFavouritesContacts.innerHTML = isFavouriteArray.length;
    totalEmergencyContacts.innerHTML = isEmergencyArray.length;
    onDisplayFavouriteContactstauts();
    onDisplayEmergencyContactstauts();
}

/**
 * This Function Resets the Inputs of the Form
 * @returns
 *  */
function resetInputs() {
    fullName.value = "";
    phoneNumber.value = "";
    emailAdress.value = "";
    userAdress.value = "";
    userGroup.value = "";
    userNotes.value = "";

    for (var i = 0; i < userStatus.length; i++) {
        if (userStatus[i].checked) {
            userStatus[i].checked = false;
        }
    }

    saveContact.classList.remove('d-none');
    saveContact.classList.add('d-flex');

    updateContact.classList.remove('d-flex');
    updateContact.classList.add('d-none');
}

/**
 * This Function Returns the Status of the User Contact Status Check Buttons
 * @returns contactStatus
 *  */
function getUserStatus() {
    for (var i = 0; i < userStatus.length; i++) {
        if (userStatus[i].checked) {
            var contactStatusValue = userStatus[i].value;
            return contactStatusValue;
        }
    }
}


/**
 * This Function Gets the Status of all Contacts Array Whether its Favourites and Emergencies
 * @returns 
 *  */
function getContactStatus() {
    var statuses = []
    for (var i = 0; i < userStatus.length; i++) {
        if (userStatus[i].checked) {
            var contactStatus = userStatus[i].id;
            statuses.push(userStatus[i].id);
        }
    }
    return statuses;
}

/**
 * This Function Adds The Favourites and Emergencies Contacts to Arrayies
 * @param arr
 * @returns 
 *  */
function addContactStatus(arr) {
    isFavouriteArray = [];
    isEmergencyArray = [];
    for (var i = 0; i < arr.length; i++) {
        var status = arr[i].contactStatus || [];
        if (status.includes('isFavourite')) {
            isFavouriteArray.push(arr[i]);
        }
        if (status.includes('isEmergency')) {
            isEmergencyArray.push(arr[i]);
        }
    }
    localStorage.setItem('isFavouriteArray', JSON.stringify(isFavouriteArray));
    localStorage.setItem('isEmergencyArray', JSON.stringify(isEmergencyArray));
}

/**
 * This Function Displays the Favourites List
 * @returns 
 *  */
function onDisplayFavouriteContactstauts() {
    var contactsInnerHtmlContainer = '';
    for (var i = 0; i < isFavouriteArray.length; i++) {
        contactsInnerHtmlContainer += `
                <div class="d-flex justify-content-between align-items-center border border-1 p-2 rounded-3 shadow-sm">
                    <div class="d-flex gap-2 ">
                        <div id="contactIcon"
                            class="d-flex justify-content-center align-items-center bg-indigo-500 bg-gradient p-3 rounded-3 text-white inter-600">
                            ${isFavouriteArray[i].name.split(' ')[0][0] + isFavouriteArray[i].name.split(' ')[1][0]}</div>
                        <div class="d-flex flex-column justify-content-center align-align-content-center">
                            <h3 id="contactName" class="inter-600 smaller m-0">${isFavouriteArray[i].name}</h3>
                            <div>
                                <span id="contactPhone"
                                    class="smaller inter-400 text-gray-500">${isFavouriteArray[i].number}</span>
                            </div>
                        </div>
                    </div>
                    <!-- Phone Icone -->
                    <a href="tel:${isFavouriteArray[i].number}">
                        <div class="bg-green-100 rounded-2 p-2 small"><i class="fa-solid fa-phone text-green-500"></i>
                        </div>
                    </a>
                </div>`
    }
    favoritesContactsContainer.innerHTML = contactsInnerHtmlContainer;
    favoritesContactsContainerxl.innerHTML = contactsInnerHtmlContainer;
}


/**
 * This Function Displays the Emergency List
 * @returns 
 *  */
function onDisplayEmergencyContactstauts() {
    var contactsInnerHtmlContainer = '';
    for (var i = 0; i < isEmergencyArray.length; i++) {
        contactsInnerHtmlContainer +=
            `<div class="d-flex justify-content-between align-items-center border border-1 p-2 rounded-3 shadow-sm"> 
            <div class="d-flex gap-2 "> 
                <div id="contactIcon" class="d-flex justify-content-center align-items-center bg-red-500 bg-gradient p-3 rounded-3 text-white inter-600"> 
                    ${isEmergencyArray[i].name.split(' ')[0][0] + isEmergencyArray[i].name.split(' ')[1][0]}
                    </div> 
                <div class="d-flex flex-column justify-content-center align-align-content-center"> 
                    <h3 id="contactName" class="inter-600 smaller m-0">${isEmergencyArray[i].name}</h3> 
                    <div> <span id="contactPhone" class="smaller inter-400 text-gray-500">${isEmergencyArray[i].number}</span> 
                        </div> 
                            </div> 
                                </div> 
                        <a href="tel:${isEmergencyArray[i].number}"> 
                        <div class="bg-green-100 rounded-2 p-2 small"><i class="fa-solid fa-phone text-green-500"></i> 
                            </div> 
                        </a> 
        </div>`
    }
    emergencyContactsContainer.innerHTML = contactsInnerHtmlContainer;
    emergencyContactsContainerxl.innerHTML = contactsInnerHtmlContainer;
}


/**
 * This Function Updates the isemergency and isFavourite Arrays
 * @returns 
 *  */
function updateFavEmergArrays() {
    isFavouriteArray = [];
    isEmergencyArray = [];

    for (var i = 0; i < allContacts.length; i++) {
        const statuses = allContacts[i].contactStatus || [];
        if (statuses.includes('isFavourite')) isFavouriteArray.push(allContacts[i]);
        if (statuses.includes('isEmergency')) isEmergencyArray.push(allContacts[i]);
    }

    // Save to localStorage
    localStorage.setItem('isFavouriteArray', JSON.stringify(isFavouriteArray));
    localStorage.setItem('isEmergencyArray', JSON.stringify(isEmergencyArray));
}

/**
 * This Function Toggles the Emergncy Button Icon
 * @param index
 * @returns
 *  */
function onToggleEmergency(index) {
    var contact = allContacts[index];
    if (contact.contactStatus.includes('isEmergency')) {
        contact.contactStatus = contact.contactStatus.filter(status => status !== 'isEmergency');
    } else {
        contact.contactStatus.push('isEmergency');
    }
    localStorage.setItem('allContacts', JSON.stringify(allContacts));
    updateFavEmergArrays();
    addContactStatus(allContacts);
    onDisplayContacts(allContacts);
}

/**
 * This Function Toggles the Favourite Button Icon
 * @param index
 * @returns
 *  */
function onToggleFavourites(index) {
    var contact = allContacts[index];
    if (contact.contactStatus.includes('isFavourite')) {
        contact.contactStatus = contact.contactStatus.filter(status => status !== 'isFavourite');
    } else {
        contact.contactStatus.push('isFavourite');
    }
    localStorage.setItem('allContacts', JSON.stringify(allContacts));
    updateFavEmergArrays();
    addContactStatus(allContacts);
    onDisplayContacts(allContacts);
}


/**
 * This Function Displays the Selected Contact on the Form
 * @param index
 * @returns
 *  */
function onDisplaySelectedContact(index) {
    saveContact.classList.remove('d-flex');
    saveContact.classList.add('d-none');

    updateContact.classList.remove('d-none');
    updateContact.classList.add('d-flex');
    currentSelectedIndexOfContact = index;
    var currentContact = allContacts[index];

    fullName.value = currentContact.name;
    phoneNumber.value = currentContact.number;
    emailAdress.value = currentContact.emailAddr;
    userAdress.value = currentContact.userAddr;
    userGroup.value = currentContact.group;
    userNotes.value = currentContact.notes;

    for (var i = 0; i < userStatus.length; i++) {
        if (userStatus[i].value === currentContact.userStatus) {
            userStatus[i].checked = true;
        }
    }
}


/**
 * This Function Updates the Selected Contact thats on the Form
 * @returns
 *  */
function onUpdateSelectedContact() {
    var newContact = {
        photo: `./images/${avatarPhoto.files[0]?.name || 'avatar-1.jpg'}`,
        name: fullName.value,
        number: phoneNumber.value,
        emailAddr: emailAdress.value,
        userAddr: userAdress.value,
        group: userGroup.value,
        notes: userNotes.value,
        userStatus: getUserStatus(),
        contactStatus: getContactStatus()
    }
    allContacts.splice(currentSelectedIndexOfContact, 1, newContact);
    localStorage.setItem('allContacts', JSON.stringify(allContacts));
    addContactStatus(allContacts);
    updateFavEmergArrays();
    onDisplayContacts(allContacts);
    resetInputs();
    const modalElement = document.getElementById('formModal');
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
}

/**
 * This Function Delete the Selected Contact
 * @returns
 *  */
function onDeleteSelectedContact(index) {
    allContacts.splice(index, 1);
    localStorage.setItem('allContacts', JSON.stringify(allContacts));
    updateFavEmergArrays();
    onDisplayContacts(allContacts);
    onDisplayFavouriteContactstauts();
    onDisplayEmergencyContactstauts();
}

/**
 * This Function Search for a Selected Contact
 * @param searchTerm
 * @returns
 * */
function filterProducts(searchTerm) {
    var filteredContactsArr = [];
    var newHighlightedText = `<span class="fw-bold bg-warning">${searchTerm}</span>`
    for (var i = 0; i < allContacts.length; i++) {
        if (allContacts[i].name.includes(searchTerm)) {
            filteredContactsArr.push(allContacts[i]);
        }
    }
    onDisplayContacts(filteredContactsArr, newHighlightedText);
}

/**
 * This Function Validate the Inputs on the Form
 * @param element
 * @param key
 * @returns validationResult
 * */
function elementValidation(element, key) {
    var validationResult = regex[key].test(element.value);
    if (validationResult) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        element.nextElementSibling.classList.add('d-none')
    }
    else {
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        element.nextElementSibling.classList.remove('d-none')
    }
    return validationResult;
}

/**
 * This Function Checks the Inputs for Validation and is used to Stop the User from Adding a no Valid Inputs
 * @returns( True, False )
 * */
function isFormValid() {
    return elementValidation(fullName, 'fullName') &&
        elementValidation(phoneNumber, 'phoneNumber') &&
        elementValidation(emailAdress, 'emailAdress') &&
        elementValidation(userAdress, 'address') &&
        elementValidation(userGroup, 'group')
}

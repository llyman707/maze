CREATE TABLE travel_contacts(
    profile_number VARCHAR(500),
    traveler_id SERIAL PRIMARY KEY UNIQUE,
    profile_type VARCHAR(500),
    profile_name VARCHAR(500),
    profile_id VARCHAR(500),
    department_desc VARCHAR(500),
    primary_traveler VARCHAR(500),
    primary_relationship VARCHAR(500),
    profile_branch VARCHAR(500),
    profile_title1 VARCHAR(500),
    profile_createdby VARCHAR(500),
    profile_createddate VARCHAR(500),
    profile_firstname VARCHAR(500),
    profile_lastname VARCHAR(500),
    profile_middlename VARCHAR(500),
    profile_modifiedby VARCHAR(500),
    profile_modifieddate VARCHAR(500),
    profile_nameupper VARCHAR(500),
    profile_preferred VARCHAR(500),
    profile_agent VARCHAR(500),
    profile_primtraveler VARCHAR(500),
    profile_referredby VARCHAR(500),
    profile_salutation VARCHAR(500),
    profile_vendorid VARCHAR(500),
    profile_webid VARCHAR(500),
    profile_password VARCHAR(500),
    profile_citizenship VARCHAR(500),
    profile_title2 VARCHAR(500)t,
    profile_emeremail VARCHAR(500),
    profile_emermisc VARCHAR(500),
    profile_emername VARCHAR(500),
    profile_emerphone VARCHAR(500),
    profile_emerrel VARCHAR(500),
    profile_first VARCHAR(500),
    profile_gender VARCHAR(500),
    profile_last VARCHAR(500),
    profile_middle VARCHAR(500),
    profile_namecombo VARCHAR(500),
    passport_expiredate1 VARCHAR(500),
    passport_expiredate2 VARCHAR(500),
    passport_issuedate1 VARCHAR(500),
    passport_issuedate2 VARCHAR(500),
    passport_issuecity1 VARCHAR(500),
    passport_issuecity2 VARCHAR(500),
    passport_issuecountry1 VARCHAR(500),
    passport_issuecountry2 VARCHAR(500),
    passport_number1 VARCHAR(500),
    passport_number2 VARCHAR(500),
    profile_redressno VARCHAR(500)
)
    
CREATE TABLE preferences(
    profile_number VARCHAR(100),
    traveler_id SERIAL PRIMARY KEY UNIQUE,
    flight_ff VARCHAR(500)
    flight_seat VARCHAR(500)
    flight_meal VARCHAR(500)
    hotel_room VARCHAR(500)
    special_request VARCHAR(500)
    flight_company VARCHAR(500)
    car_company VARCHAR(500)
    car_class VARCHAR(500)
    flight_class VARCHAR(500)
    cruise_meal VARCHAR(500),
    cruise_size VARCHAR(500),
    profile_escortpref VARCHAR(500)
    hotel_bed VARCHAR(500)
    hotel_roomlocation VARCHAR(500)
    hotel_pref VARCHAR(500)
    profile_knowntraveller VARCHAR(500)
    profile_meal VARCHAR(500)
    profile_notes VARCHAR(500)
    profile_seat VARCHAR(500)
    profile_special VARCHAR(500)
)

CREATE TABLE address(
    profile_number VARCHAR(100),
    traveler_id SERIAL PRIMARY KEY UNIQUE,
    primary_phone VARCHAR(100),
    primary_emailid VARCHAR(100),
    primary_email1 VARCHAR(100),
    primary_email2 VARCHAR(100),
    primary_emailmarket VARCHAR(100),
    primary_faxid VARCHAR(100),
    primary_faxdesc VARCHAR(100),
    primary_faxno VARCHAR(100),
    primary_faxmarket VARCHAR(100),
    primary_phoneid VARCHAR(100),
    primary_phonedesc VARCHAR(100),
    primary_phonemarket VARCHAR(100),
    primary_websiteid VARCHAR(100),
    primary_websitedesc VARCHAR(100),
    primary_website VARCHAR(100),
    primary_websitemarket VARCHAR(100),
)



CREATE TABLE address(
    profile_number VARCHAR(100),
    traveler_id SERIAL PRIMARY KEY UNIQUE,
    primary_street1 VARCHAR(100),
    primary_street2 VARCHAR(100),
    primary_addressno VARCHAR(100),
    primary_apt VARCHAR(100),
    primary_city VARCHAR(100),
    primary_country VARCHAR(100),
    primary_desc VARCHAR(100),
    primary_state VARCHAR(100),
    primary_zip VARCHAR(100),
    alternate_street VARCHAR(100),
    alternate_addressno VARCHAR(100),
    alternate_apt VARCHAR(100),
    alternate_city VARCHAR(100),
    alternate_country VARCHAR(100),
    alternate_desc VARCHAR(100),
    alternate_state VARCHAR(100),
    alternate_zip VARCHAR(100),
    bill_street1 VARCHAR(100),
    bill_street2 VARCHAR(100),
    bill_addressno VARCHAR(100),
    bill_apt VARCHAR(100),
    bill_city VARCHAR(100),
    bill_country VARCHAR(100),
    bill_desc VARCHAR(100),
    bill_state VARCHAR(100),
    bill_zip VARCHAR(100),
    secondary_street1 VARCHAR(100),
    secondary_street2 VARCHAR(100),
    secondary_addressno VARCHAR(100),
    secondary_apt VARCHAR(100),
    secondary_city VARCHAR(100),
    secondary_country VARCHAR(100),
    secondary_desc VARCHAR(100),
    secondary_state VARCHAR(100),
    secondary_zip VARCHAR(100),
    ship_street1 VARCHAR(100),
    ship_street2 VARCHAR(100),
    ship_addressno VARCHAR(100),
    ship_apt VARCHAR(100),
    ship_city VARCHAR(100),
    ship_country VARCHAR(100),
    ship_desc VARCHAR(100),
    ship_state VARCHAR(100),
    ship_zip VARCHAR(100),
    profile_street1 VARCHAR(100),
    profile_street2 VARCHAR(100),
    profile_apt VARCHAR(100),
    profile_city VARCHAR(100),
    profile_country VARCHAR(100),
    profile_state VARCHAR(100),
    profile_zip VARCHAR(100),


)
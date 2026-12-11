const{HotelSearchPage}=require('../pages/HotelSearchPage');
const{HotelListingPage}=require('../pages/HotelListingPage');
const{BookingPage}=require('../pages/BookingPage'); 
class POManager{
    constructor(page){
        this.page=page;
        this.searchPage=new HotelSearchPage(this.page);
        this.listingPage=new HotelListingPage(this.page);
        this.bookingPage=new BookingPage(this.page);
    }

    getSearchPage(){
        return this.searchPage;
    }
    getListingPage(){
        return this.listingPage;
    }   
    getBookingPage(){
        return this.bookingPage;
    }
}
module.exports={POManager};
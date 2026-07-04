const initialState = {
    items: [
        { id: 1,
            img: <img className="img" src="https://www.biz-con.co.kr/upload/images/202301/400_20230116202536785_37.jpg"></img>,
            name: '아메리카노', price: 3200, quantity: 0 },
        { id: 2, 
            img: <img className="img" src="https://sitem.ssgcdn.com/97/63/77/item/1000526776397_i1_750.jpg"></img>,
            name: '카푸치노', price: 4200, quantity: 0 },
        { id: 3, 
            img: <img className="img" src="https://img.danawa.com/prod_img/500000/767/742/img/20742767_1.jpg?_v=20230630144243"></img>,
            name: '민트 모카', price: 4900, quantity: 0 },
        { id: 4, 
            img: <img className="img" src="https://m.tlj.co.kr/data/product/2019-5-17_event(13).jpg"></img>,
            name: '콜드브루', price: 3900, quantity: 0 },
        { id: 5, 
            img: <img className="img" src="https://imagecdn.dpon.gift/images/merchandises/Ediya_R%ED%9D%91%EB%8B%B9%EC%BD%9C%EB%93%9C%EB%B8%8C%EB%A3%A8.jpg"></img>,
            name: '흑당 콜드브루', price: 4200, quantity: 0 },
        { id: 6, 
            img: <img className="img" src="https://www.biz-con.co.kr/upload/images/202301/400_20230116202543192_38.jpg"></img>,
            name: '연유 콜드브루', price: 4700, quantity: 0 },
        { id: 7, 
            img: <img className="img" src="https://sweetjoung.cafe24.com/home/files/attach/images/346/605/a119043ff7dba3274719e6c18ec81f1a.jpg"></img>,
            name: '오리진 쉐이크', price: 4700, quantity: 0 },
        { id: 8, 
            img: <img className="img" src="https://sweetjoung.cafe24.com/home/files/attach/images/346/603/6f2922fa75221ac0caaf396c21cf788a.jpg"></img>,
            name: '초코쿠키 쉐이크', price: 4900, quantity: 0 },
        { id: 9, 
            img: <img className="img" src="https://img.danawa.com/prod_img/500000/218/287/img/4287218_1.jpg?shrink=360:360"></img>,
            name: '딸기 쉐이크', price: 5200, quantity: 0 }
    ]
};

function reducer(state = initialState, action) {
    switch (action.type) {
        case 'INCREASE' : {
            const updatedItems = [];
            for (let i = 0; i < state.items.length; i++) {
                const item = state.items[i];
                if (item.id === action.id) {
                    updatedItems.push({ ...item, quantity: item.quantity + 1 })
                }
                else {
                    updatedItems.push(item);
                }
            }
            return { ...state, items: updatedItems };
        }
        case 'DECREASE' : {
            const updatedItems = [];
            for (let i = 0; i < state.items.length; i++) {
                const item = state.items[i];
                if (item.id === action.id) {
                    const newQuantity = item.quantity > 0 ? item.quantity -1 : 0;
                    updatedItems.push({ ...item, quantity: newQuantity });
                }
                else {
                    updatedItems.push(item);
                }
            }
            return { ...state, items: updatedItems };
        }
        case 'RESET': {
            const resetItems = [];
            for(let i = 0; i < initialState.items.length; i++) {
                const item = initialState.items[i];
                resetItems.push({ 
                id: item.id, 
                img: item.img,
                name: item.name, 
                price: item.price, 
                quantity: 0
            });
        }
        return {
            ...state,
            items: resetItems
        };
        }

        default:
            return state;
    }
}

export default reducer;
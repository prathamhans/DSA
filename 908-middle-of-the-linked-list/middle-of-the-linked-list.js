
var middleNode = function(head) {
    let temp = head
    let counter=0
    while(temp != null){
        counter++
        temp= temp.next
    }
    let midd = Math.floor((counter/2))
     temp = head
    while(midd>0){
        temp= temp.next
        midd--
    }
    return temp
};
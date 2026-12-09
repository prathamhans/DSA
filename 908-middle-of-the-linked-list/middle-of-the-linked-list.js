
var middleNode = function(head) {
    let temp = head
    let counter=0
    while(temp != null){
        counter++
        temp= temp.next
    }
    let midd = Math.floor((counter/2)+1)
     temp = head
      while(temp != null){
        midd=midd-1
        if(midd==0){
            break;
        }
        temp= temp.next
    }
    return temp
};
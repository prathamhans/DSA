var rotateRight = function(head, k) {
    let temp= head
    let length=0
    let last;
    while(temp!=null){
        length+=1
        last= temp
        temp=temp.next
    }
    if(length==0) return head
    k = k % length;
    if (k === 0) return head;


    last.next = head
    let count=0
    temp = head
    while(temp!=null){
         if (count === length - k - 1) {
            head = temp.next;
            temp.next = null;
            break;
        }
        count+=1
        temp= temp.next
    }
return head
};
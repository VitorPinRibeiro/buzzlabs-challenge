goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15319 = (function (f,blockable,meta15320){
this.f = f;
this.blockable = blockable;
this.meta15320 = meta15320;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15321,meta15320__$1){
var self__ = this;
var _15321__$1 = this;
return (new cljs.core.async.t_cljs$core$async15319(self__.f,self__.blockable,meta15320__$1));
}));

(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15321){
var self__ = this;
var _15321__$1 = this;
return self__.meta15320;
}));

(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async15319.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async15319.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta15320","meta15320",-2083862598,null)], null);
}));

(cljs.core.async.t_cljs$core$async15319.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15319.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15319");

(cljs.core.async.t_cljs$core$async15319.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15319");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15319.
 */
cljs.core.async.__GT_t_cljs$core$async15319 = (function cljs$core$async$__GT_t_cljs$core$async15319(f,blockable,meta15320){
return (new cljs.core.async.t_cljs$core$async15319(f,blockable,meta15320));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__15318 = arguments.length;
switch (G__15318) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async15319(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__15358 = arguments.length;
switch (G__15358) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__15371 = arguments.length;
switch (G__15371) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__15394 = arguments.length;
switch (G__15394) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_19699 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_19699) : fn1.call(null,val_19699));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_19699) : fn1.call(null,val_19699));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__15408 = arguments.length;
switch (G__15408) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5821__auto__)){
var ret = temp__5821__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5821__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5821__auto__)){
var retb = temp__5821__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5616__auto___19711 = n;
var x_19712 = (0);
while(true){
if((x_19712 < n__5616__auto___19711)){
(a[x_19712] = x_19712);

var G__19713 = (x_19712 + (1));
x_19712 = G__19713;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15439 = (function (flag,meta15440){
this.flag = flag;
this.meta15440 = meta15440;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15441,meta15440__$1){
var self__ = this;
var _15441__$1 = this;
return (new cljs.core.async.t_cljs$core$async15439(self__.flag,meta15440__$1));
}));

(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15441){
var self__ = this;
var _15441__$1 = this;
return self__.meta15440;
}));

(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15439.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async15439.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta15440","meta15440",-1130594843,null)], null);
}));

(cljs.core.async.t_cljs$core$async15439.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15439.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15439");

(cljs.core.async.t_cljs$core$async15439.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15439");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15439.
 */
cljs.core.async.__GT_t_cljs$core$async15439 = (function cljs$core$async$__GT_t_cljs$core$async15439(flag,meta15440){
return (new cljs.core.async.t_cljs$core$async15439(flag,meta15440));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async15439(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async15468 = (function (flag,cb,meta15469){
this.flag = flag;
this.cb = cb;
this.meta15469 = meta15469;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_15470,meta15469__$1){
var self__ = this;
var _15470__$1 = this;
return (new cljs.core.async.t_cljs$core$async15468(self__.flag,self__.cb,meta15469__$1));
}));

(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_15470){
var self__ = this;
var _15470__$1 = this;
return self__.meta15469;
}));

(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async15468.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async15468.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta15469","meta15469",176362814,null)], null);
}));

(cljs.core.async.t_cljs$core$async15468.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async15468.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async15468");

(cljs.core.async.t_cljs$core$async15468.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async15468");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async15468.
 */
cljs.core.async.__GT_t_cljs$core$async15468 = (function cljs$core$async$__GT_t_cljs$core$async15468(flag,cb,meta15469){
return (new cljs.core.async.t_cljs$core$async15468(flag,cb,meta15469));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async15468(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_19724 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_19724)){
if((!(((port_19724.cljs$core$IFn$_invoke$arity$1 ? port_19724.cljs$core$IFn$_invoke$arity$1((1)) : port_19724.call(null,(1))) == null)))){
} else {
throw (new Error(["Assert failed: ","can't put nil on channel","\n","(some? (port 1))"].join('')));
}
} else {
}

var G__19725 = (i + (1));
i = G__19725;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__15509_SHARP_){
var G__15520 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15509_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15520) : fret.call(null,G__15520));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__15510_SHARP_){
var G__15525 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__15510_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__15525) : fret.call(null,G__15525));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5025__auto__ = wport;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return port;
}
})()], null));
} else {
var G__19727 = (i + (1));
i = G__19727;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5025__auto__ = ret;
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5823__auto__ = (function (){var and__5023__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5023__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5023__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var got = temp__5823__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5755__auto__ = [];
var len__5749__auto___19728 = arguments.length;
var i__5750__auto___19729 = (0);
while(true){
if((i__5750__auto___19729 < len__5749__auto___19728)){
args__5755__auto__.push((arguments[i__5750__auto___19729]));

var G__19730 = (i__5750__auto___19729 + (1));
i__5750__auto___19729 = G__19730;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__15555){
var map__15556 = p__15555;
var map__15556__$1 = cljs.core.__destructure_map(map__15556);
var opts = map__15556__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq15546){
var G__15547 = cljs.core.first(seq15546);
var seq15546__$1 = cljs.core.next(seq15546);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15547,seq15546__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__15563 = arguments.length;
switch (G__15563) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__15191__auto___19732 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_15630){
var state_val_15635 = (state_15630[(1)]);
if((state_val_15635 === (7))){
var inst_15626 = (state_15630[(2)]);
var state_15630__$1 = state_15630;
var statearr_15643_19733 = state_15630__$1;
(statearr_15643_19733[(2)] = inst_15626);

(statearr_15643_19733[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (1))){
var state_15630__$1 = state_15630;
var statearr_15645_19735 = state_15630__$1;
(statearr_15645_19735[(2)] = null);

(statearr_15645_19735[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (4))){
var inst_15595 = (state_15630[(7)]);
var inst_15595__$1 = (state_15630[(2)]);
var inst_15608 = (inst_15595__$1 == null);
var state_15630__$1 = (function (){var statearr_15655 = state_15630;
(statearr_15655[(7)] = inst_15595__$1);

return statearr_15655;
})();
if(cljs.core.truth_(inst_15608)){
var statearr_15659_19740 = state_15630__$1;
(statearr_15659_19740[(1)] = (5));

} else {
var statearr_15661_19741 = state_15630__$1;
(statearr_15661_19741[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (13))){
var state_15630__$1 = state_15630;
var statearr_15664_19743 = state_15630__$1;
(statearr_15664_19743[(2)] = null);

(statearr_15664_19743[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (6))){
var inst_15595 = (state_15630[(7)]);
var state_15630__$1 = state_15630;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15630__$1,(11),to,inst_15595);
} else {
if((state_val_15635 === (3))){
var inst_15628 = (state_15630[(2)]);
var state_15630__$1 = state_15630;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15630__$1,inst_15628);
} else {
if((state_val_15635 === (12))){
var state_15630__$1 = state_15630;
var statearr_15678_19745 = state_15630__$1;
(statearr_15678_19745[(2)] = null);

(statearr_15678_19745[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (2))){
var state_15630__$1 = state_15630;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15630__$1,(4),from);
} else {
if((state_val_15635 === (11))){
var inst_15618 = (state_15630[(2)]);
var state_15630__$1 = state_15630;
if(cljs.core.truth_(inst_15618)){
var statearr_15680_19746 = state_15630__$1;
(statearr_15680_19746[(1)] = (12));

} else {
var statearr_15681_19747 = state_15630__$1;
(statearr_15681_19747[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (9))){
var state_15630__$1 = state_15630;
var statearr_15682_19748 = state_15630__$1;
(statearr_15682_19748[(2)] = null);

(statearr_15682_19748[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (5))){
var state_15630__$1 = state_15630;
if(cljs.core.truth_(close_QMARK_)){
var statearr_15683_19753 = state_15630__$1;
(statearr_15683_19753[(1)] = (8));

} else {
var statearr_15687_19754 = state_15630__$1;
(statearr_15687_19754[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (14))){
var inst_15624 = (state_15630[(2)]);
var state_15630__$1 = state_15630;
var statearr_15689_19755 = state_15630__$1;
(statearr_15689_19755[(2)] = inst_15624);

(statearr_15689_19755[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (10))){
var inst_15615 = (state_15630[(2)]);
var state_15630__$1 = state_15630;
var statearr_15690_19756 = state_15630__$1;
(statearr_15690_19756[(2)] = inst_15615);

(statearr_15690_19756[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15635 === (8))){
var inst_15611 = cljs.core.async.close_BANG_(to);
var state_15630__$1 = state_15630;
var statearr_15691_19757 = state_15630__$1;
(statearr_15691_19757[(2)] = inst_15611);

(statearr_15691_19757[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_15692 = [null,null,null,null,null,null,null,null];
(statearr_15692[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_15692[(1)] = (1));

return statearr_15692;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_15630){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_15630);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e15695){var ex__13575__auto__ = e15695;
var statearr_15698_19761 = state_15630;
(statearr_15698_19761[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_15630[(4)]))){
var statearr_15701_19768 = state_15630;
(statearr_15701_19768[(1)] = cljs.core.first((state_15630[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19769 = state_15630;
state_15630 = G__19769;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_15630){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_15630);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_15704 = f__15193__auto__();
(statearr_15704[(6)] = c__15191__auto___19732);

return statearr_15704;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__15720){
var vec__15721 = p__15720;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15721,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15721,(1),null);
var job = vec__15721;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__15191__auto___19770 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_15735){
var state_val_15736 = (state_15735[(1)]);
if((state_val_15736 === (1))){
var state_15735__$1 = state_15735;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15735__$1,(2),res,v);
} else {
if((state_val_15736 === (2))){
var inst_15732 = (state_15735[(2)]);
var inst_15733 = cljs.core.async.close_BANG_(res);
var state_15735__$1 = (function (){var statearr_15737 = state_15735;
(statearr_15737[(7)] = inst_15732);

return statearr_15737;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_15735__$1,inst_15733);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_15742 = [null,null,null,null,null,null,null,null];
(statearr_15742[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__);

(statearr_15742[(1)] = (1));

return statearr_15742;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1 = (function (state_15735){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_15735);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e15743){var ex__13575__auto__ = e15743;
var statearr_15744_19785 = state_15735;
(statearr_15744_19785[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_15735[(4)]))){
var statearr_15746_19786 = state_15735;
(statearr_15746_19786[(1)] = cljs.core.first((state_15735[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19787 = state_15735;
state_15735 = G__19787;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = function(state_15735){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1.call(this,state_15735);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_15750 = f__15193__auto__();
(statearr_15750[(6)] = c__15191__auto___19770);

return statearr_15750;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__15752){
var vec__15753 = p__15752;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15753,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15753,(1),null);
var job = vec__15753;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5616__auto___19788 = n;
var __19789 = (0);
while(true){
if((__19789 < n__5616__auto___19788)){
var G__15757_19790 = type;
var G__15757_19791__$1 = (((G__15757_19790 instanceof cljs.core.Keyword))?G__15757_19790.fqn:null);
switch (G__15757_19791__$1) {
case "compute":
var c__15191__auto___19793 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__19789,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = ((function (__19789,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function (state_15783){
var state_val_15784 = (state_15783[(1)]);
if((state_val_15784 === (1))){
var state_15783__$1 = state_15783;
var statearr_15787_19795 = state_15783__$1;
(statearr_15787_19795[(2)] = null);

(statearr_15787_19795[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15784 === (2))){
var state_15783__$1 = state_15783;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15783__$1,(4),jobs);
} else {
if((state_val_15784 === (3))){
var inst_15781 = (state_15783[(2)]);
var state_15783__$1 = state_15783;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15783__$1,inst_15781);
} else {
if((state_val_15784 === (4))){
var inst_15770 = (state_15783[(2)]);
var inst_15774 = process__$1(inst_15770);
var state_15783__$1 = state_15783;
if(cljs.core.truth_(inst_15774)){
var statearr_15794_19798 = state_15783__$1;
(statearr_15794_19798[(1)] = (5));

} else {
var statearr_15799_19799 = state_15783__$1;
(statearr_15799_19799[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15784 === (5))){
var state_15783__$1 = state_15783;
var statearr_15807_19800 = state_15783__$1;
(statearr_15807_19800[(2)] = null);

(statearr_15807_19800[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15784 === (6))){
var state_15783__$1 = state_15783;
var statearr_15811_19801 = state_15783__$1;
(statearr_15811_19801[(2)] = null);

(statearr_15811_19801[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15784 === (7))){
var inst_15779 = (state_15783[(2)]);
var state_15783__$1 = state_15783;
var statearr_15812_19802 = state_15783__$1;
(statearr_15812_19802[(2)] = inst_15779);

(statearr_15812_19802[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__19789,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
;
return ((function (__19789,switch__13571__auto__,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_15813 = [null,null,null,null,null,null,null];
(statearr_15813[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__);

(statearr_15813[(1)] = (1));

return statearr_15813;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1 = (function (state_15783){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_15783);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e15814){var ex__13575__auto__ = e15814;
var statearr_15817_19805 = state_15783;
(statearr_15817_19805[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_15783[(4)]))){
var statearr_15819_19806 = state_15783;
(statearr_15819_19806[(1)] = cljs.core.first((state_15783[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19807 = state_15783;
state_15783 = G__19807;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = function(state_15783){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1.call(this,state_15783);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__;
})()
;})(__19789,switch__13571__auto__,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
})();
var state__15194__auto__ = (function (){var statearr_15828 = f__15193__auto__();
(statearr_15828[(6)] = c__15191__auto___19793);

return statearr_15828;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
});})(__19789,c__15191__auto___19793,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
);


break;
case "async":
var c__15191__auto___19812 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__19789,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = ((function (__19789,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function (state_15862){
var state_val_15863 = (state_15862[(1)]);
if((state_val_15863 === (1))){
var state_15862__$1 = state_15862;
var statearr_15879_19815 = state_15862__$1;
(statearr_15879_19815[(2)] = null);

(statearr_15879_19815[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15863 === (2))){
var state_15862__$1 = state_15862;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15862__$1,(4),jobs);
} else {
if((state_val_15863 === (3))){
var inst_15857 = (state_15862[(2)]);
var state_15862__$1 = state_15862;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15862__$1,inst_15857);
} else {
if((state_val_15863 === (4))){
var inst_15843 = (state_15862[(2)]);
var inst_15845 = async(inst_15843);
var state_15862__$1 = state_15862;
if(cljs.core.truth_(inst_15845)){
var statearr_15885_19816 = state_15862__$1;
(statearr_15885_19816[(1)] = (5));

} else {
var statearr_15887_19817 = state_15862__$1;
(statearr_15887_19817[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15863 === (5))){
var state_15862__$1 = state_15862;
var statearr_15890_19818 = state_15862__$1;
(statearr_15890_19818[(2)] = null);

(statearr_15890_19818[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15863 === (6))){
var state_15862__$1 = state_15862;
var statearr_15893_19819 = state_15862__$1;
(statearr_15893_19819[(2)] = null);

(statearr_15893_19819[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15863 === (7))){
var inst_15850 = (state_15862[(2)]);
var state_15862__$1 = state_15862;
var statearr_15896_19826 = state_15862__$1;
(statearr_15896_19826[(2)] = inst_15850);

(statearr_15896_19826[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__19789,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
;
return ((function (__19789,switch__13571__auto__,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_15901 = [null,null,null,null,null,null,null];
(statearr_15901[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__);

(statearr_15901[(1)] = (1));

return statearr_15901;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1 = (function (state_15862){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_15862);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e15902){var ex__13575__auto__ = e15902;
var statearr_15903_19832 = state_15862;
(statearr_15903_19832[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_15862[(4)]))){
var statearr_15904_19833 = state_15862;
(statearr_15904_19833[(1)] = cljs.core.first((state_15862[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19834 = state_15862;
state_15862 = G__19834;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = function(state_15862){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1.call(this,state_15862);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__;
})()
;})(__19789,switch__13571__auto__,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
})();
var state__15194__auto__ = (function (){var statearr_15912 = f__15193__auto__();
(statearr_15912[(6)] = c__15191__auto___19812);

return statearr_15912;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
});})(__19789,c__15191__auto___19812,G__15757_19790,G__15757_19791__$1,n__5616__auto___19788,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__15757_19791__$1)].join('')));

}

var G__19837 = (__19789 + (1));
__19789 = G__19837;
continue;
} else {
}
break;
}

var c__15191__auto___19843 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_15983){
var state_val_15985 = (state_15983[(1)]);
if((state_val_15985 === (7))){
var inst_15974 = (state_15983[(2)]);
var state_15983__$1 = state_15983;
var statearr_16053_19846 = state_15983__$1;
(statearr_16053_19846[(2)] = inst_15974);

(statearr_16053_19846[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15985 === (1))){
var state_15983__$1 = state_15983;
var statearr_16055_19847 = state_15983__$1;
(statearr_16055_19847[(2)] = null);

(statearr_16055_19847[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15985 === (4))){
var inst_15918 = (state_15983[(7)]);
var inst_15918__$1 = (state_15983[(2)]);
var inst_15920 = (inst_15918__$1 == null);
var state_15983__$1 = (function (){var statearr_16056 = state_15983;
(statearr_16056[(7)] = inst_15918__$1);

return statearr_16056;
})();
if(cljs.core.truth_(inst_15920)){
var statearr_16058_19848 = state_15983__$1;
(statearr_16058_19848[(1)] = (5));

} else {
var statearr_16062_19849 = state_15983__$1;
(statearr_16062_19849[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15985 === (6))){
var inst_15918 = (state_15983[(7)]);
var inst_15924 = (state_15983[(8)]);
var inst_15924__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_15925 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_15952 = [inst_15918,inst_15924__$1];
var inst_15954 = (new cljs.core.PersistentVector(null,2,(5),inst_15925,inst_15952,null));
var state_15983__$1 = (function (){var statearr_16064 = state_15983;
(statearr_16064[(8)] = inst_15924__$1);

return statearr_16064;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15983__$1,(8),jobs,inst_15954);
} else {
if((state_val_15985 === (3))){
var inst_15976 = (state_15983[(2)]);
var state_15983__$1 = state_15983;
return cljs.core.async.impl.ioc_helpers.return_chan(state_15983__$1,inst_15976);
} else {
if((state_val_15985 === (2))){
var state_15983__$1 = state_15983;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_15983__$1,(4),from);
} else {
if((state_val_15985 === (9))){
var inst_15963 = (state_15983[(2)]);
var state_15983__$1 = (function (){var statearr_16084 = state_15983;
(statearr_16084[(9)] = inst_15963);

return statearr_16084;
})();
var statearr_16090_19857 = state_15983__$1;
(statearr_16090_19857[(2)] = null);

(statearr_16090_19857[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15985 === (5))){
var inst_15922 = cljs.core.async.close_BANG_(jobs);
var state_15983__$1 = state_15983;
var statearr_16103_19858 = state_15983__$1;
(statearr_16103_19858[(2)] = inst_15922);

(statearr_16103_19858[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_15985 === (8))){
var inst_15924 = (state_15983[(8)]);
var inst_15960 = (state_15983[(2)]);
var state_15983__$1 = (function (){var statearr_16108 = state_15983;
(statearr_16108[(10)] = inst_15960);

return statearr_16108;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_15983__$1,(9),results,inst_15924);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_16131 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_16131[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__);

(statearr_16131[(1)] = (1));

return statearr_16131;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1 = (function (state_15983){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_15983);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16136){var ex__13575__auto__ = e16136;
var statearr_16137_19862 = state_15983;
(statearr_16137_19862[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_15983[(4)]))){
var statearr_16141_19863 = state_15983;
(statearr_16141_19863[(1)] = cljs.core.first((state_15983[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19864 = state_15983;
state_15983 = G__19864;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = function(state_15983){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1.call(this,state_15983);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16151 = f__15193__auto__();
(statearr_16151[(6)] = c__15191__auto___19843);

return statearr_16151;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


var c__15191__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_16214){
var state_val_16215 = (state_16214[(1)]);
if((state_val_16215 === (7))){
var inst_16205 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
var statearr_16222_19865 = state_16214__$1;
(statearr_16222_19865[(2)] = inst_16205);

(statearr_16222_19865[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (20))){
var state_16214__$1 = state_16214;
var statearr_16224_19866 = state_16214__$1;
(statearr_16224_19866[(2)] = null);

(statearr_16224_19866[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (1))){
var state_16214__$1 = state_16214;
var statearr_16226_19867 = state_16214__$1;
(statearr_16226_19867[(2)] = null);

(statearr_16226_19867[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (4))){
var inst_16160 = (state_16214[(7)]);
var inst_16160__$1 = (state_16214[(2)]);
var inst_16161 = (inst_16160__$1 == null);
var state_16214__$1 = (function (){var statearr_16242 = state_16214;
(statearr_16242[(7)] = inst_16160__$1);

return statearr_16242;
})();
if(cljs.core.truth_(inst_16161)){
var statearr_16245_19869 = state_16214__$1;
(statearr_16245_19869[(1)] = (5));

} else {
var statearr_16246_19870 = state_16214__$1;
(statearr_16246_19870[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (15))){
var inst_16185 = (state_16214[(8)]);
var state_16214__$1 = state_16214;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16214__$1,(18),to,inst_16185);
} else {
if((state_val_16215 === (21))){
var inst_16200 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
var statearr_16254_19871 = state_16214__$1;
(statearr_16254_19871[(2)] = inst_16200);

(statearr_16254_19871[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (13))){
var inst_16202 = (state_16214[(2)]);
var state_16214__$1 = (function (){var statearr_16257 = state_16214;
(statearr_16257[(9)] = inst_16202);

return statearr_16257;
})();
var statearr_16259_19872 = state_16214__$1;
(statearr_16259_19872[(2)] = null);

(statearr_16259_19872[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (6))){
var inst_16160 = (state_16214[(7)]);
var state_16214__$1 = state_16214;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16214__$1,(11),inst_16160);
} else {
if((state_val_16215 === (17))){
var inst_16195 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
if(cljs.core.truth_(inst_16195)){
var statearr_16266_19873 = state_16214__$1;
(statearr_16266_19873[(1)] = (19));

} else {
var statearr_16270_19874 = state_16214__$1;
(statearr_16270_19874[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (3))){
var inst_16207 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16214__$1,inst_16207);
} else {
if((state_val_16215 === (12))){
var inst_16180 = (state_16214[(10)]);
var state_16214__$1 = state_16214;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16214__$1,(14),inst_16180);
} else {
if((state_val_16215 === (2))){
var state_16214__$1 = state_16214;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16214__$1,(4),results);
} else {
if((state_val_16215 === (19))){
var state_16214__$1 = state_16214;
var statearr_16280_19875 = state_16214__$1;
(statearr_16280_19875[(2)] = null);

(statearr_16280_19875[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (11))){
var inst_16180 = (state_16214[(2)]);
var state_16214__$1 = (function (){var statearr_16284 = state_16214;
(statearr_16284[(10)] = inst_16180);

return statearr_16284;
})();
var statearr_16285_19876 = state_16214__$1;
(statearr_16285_19876[(2)] = null);

(statearr_16285_19876[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (9))){
var state_16214__$1 = state_16214;
var statearr_16288_19877 = state_16214__$1;
(statearr_16288_19877[(2)] = null);

(statearr_16288_19877[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (5))){
var state_16214__$1 = state_16214;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16290_19878 = state_16214__$1;
(statearr_16290_19878[(1)] = (8));

} else {
var statearr_16291_19879 = state_16214__$1;
(statearr_16291_19879[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (14))){
var inst_16185 = (state_16214[(8)]);
var inst_16187 = (state_16214[(11)]);
var inst_16185__$1 = (state_16214[(2)]);
var inst_16186 = (inst_16185__$1 == null);
var inst_16187__$1 = cljs.core.not(inst_16186);
var state_16214__$1 = (function (){var statearr_16293 = state_16214;
(statearr_16293[(8)] = inst_16185__$1);

(statearr_16293[(11)] = inst_16187__$1);

return statearr_16293;
})();
if(inst_16187__$1){
var statearr_16295_19881 = state_16214__$1;
(statearr_16295_19881[(1)] = (15));

} else {
var statearr_16296_19882 = state_16214__$1;
(statearr_16296_19882[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (16))){
var inst_16187 = (state_16214[(11)]);
var state_16214__$1 = state_16214;
var statearr_16298_19883 = state_16214__$1;
(statearr_16298_19883[(2)] = inst_16187);

(statearr_16298_19883[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (10))){
var inst_16175 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
var statearr_16304_19884 = state_16214__$1;
(statearr_16304_19884[(2)] = inst_16175);

(statearr_16304_19884[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (18))){
var inst_16192 = (state_16214[(2)]);
var state_16214__$1 = state_16214;
var statearr_16305_19894 = state_16214__$1;
(statearr_16305_19894[(2)] = inst_16192);

(statearr_16305_19894[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16215 === (8))){
var inst_16168 = cljs.core.async.close_BANG_(to);
var state_16214__$1 = state_16214;
var statearr_16312_19895 = state_16214__$1;
(statearr_16312_19895[(2)] = inst_16168);

(statearr_16312_19895[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_16315 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_16315[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__);

(statearr_16315[(1)] = (1));

return statearr_16315;
});
var cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1 = (function (state_16214){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_16214);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16318){var ex__13575__auto__ = e16318;
var statearr_16319_19900 = state_16214;
(statearr_16319_19900[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_16214[(4)]))){
var statearr_16323_19901 = state_16214;
(statearr_16323_19901[(1)] = cljs.core.first((state_16214[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19902 = state_16214;
state_16214 = G__19902;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__ = function(state_16214){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1.call(this,state_16214);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16327 = f__15193__auto__();
(statearr_16327[(6)] = c__15191__auto__);

return statearr_16327;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

return c__15191__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__16334 = arguments.length;
switch (G__16334) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__16353 = arguments.length;
switch (G__16353) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__16401 = arguments.length;
switch (G__16401) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__15191__auto___19908 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_16496){
var state_val_16497 = (state_16496[(1)]);
if((state_val_16497 === (7))){
var inst_16479 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16508_19909 = state_16496__$1;
(statearr_16508_19909[(2)] = inst_16479);

(statearr_16508_19909[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (1))){
var state_16496__$1 = state_16496;
var statearr_16511_19910 = state_16496__$1;
(statearr_16511_19910[(2)] = null);

(statearr_16511_19910[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (4))){
var inst_16443 = (state_16496[(7)]);
var inst_16443__$1 = (state_16496[(2)]);
var inst_16452 = (inst_16443__$1 == null);
var state_16496__$1 = (function (){var statearr_16515 = state_16496;
(statearr_16515[(7)] = inst_16443__$1);

return statearr_16515;
})();
if(cljs.core.truth_(inst_16452)){
var statearr_16516_19911 = state_16496__$1;
(statearr_16516_19911[(1)] = (5));

} else {
var statearr_16518_19912 = state_16496__$1;
(statearr_16518_19912[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (13))){
var state_16496__$1 = state_16496;
var statearr_16543_19913 = state_16496__$1;
(statearr_16543_19913[(2)] = null);

(statearr_16543_19913[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (6))){
var inst_16443 = (state_16496[(7)]);
var inst_16465 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_16443) : p.call(null,inst_16443));
var state_16496__$1 = state_16496;
if(cljs.core.truth_(inst_16465)){
var statearr_16545_19915 = state_16496__$1;
(statearr_16545_19915[(1)] = (9));

} else {
var statearr_16548_19916 = state_16496__$1;
(statearr_16548_19916[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (3))){
var inst_16485 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16496__$1,inst_16485);
} else {
if((state_val_16497 === (12))){
var state_16496__$1 = state_16496;
var statearr_16549_19917 = state_16496__$1;
(statearr_16549_19917[(2)] = null);

(statearr_16549_19917[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (2))){
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16496__$1,(4),ch);
} else {
if((state_val_16497 === (11))){
var inst_16443 = (state_16496[(7)]);
var inst_16469 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16496__$1,(8),inst_16469,inst_16443);
} else {
if((state_val_16497 === (9))){
var state_16496__$1 = state_16496;
var statearr_16550_19918 = state_16496__$1;
(statearr_16550_19918[(2)] = tc);

(statearr_16550_19918[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (5))){
var inst_16455 = cljs.core.async.close_BANG_(tc);
var inst_16456 = cljs.core.async.close_BANG_(fc);
var state_16496__$1 = (function (){var statearr_16553 = state_16496;
(statearr_16553[(8)] = inst_16455);

return statearr_16553;
})();
var statearr_16556_19920 = state_16496__$1;
(statearr_16556_19920[(2)] = inst_16456);

(statearr_16556_19920[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (14))){
var inst_16477 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
var statearr_16557_19921 = state_16496__$1;
(statearr_16557_19921[(2)] = inst_16477);

(statearr_16557_19921[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (10))){
var state_16496__$1 = state_16496;
var statearr_16558_19922 = state_16496__$1;
(statearr_16558_19922[(2)] = fc);

(statearr_16558_19922[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16497 === (8))){
var inst_16471 = (state_16496[(2)]);
var state_16496__$1 = state_16496;
if(cljs.core.truth_(inst_16471)){
var statearr_16559_19923 = state_16496__$1;
(statearr_16559_19923[(1)] = (12));

} else {
var statearr_16560_19924 = state_16496__$1;
(statearr_16560_19924[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_16564 = [null,null,null,null,null,null,null,null,null];
(statearr_16564[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_16564[(1)] = (1));

return statearr_16564;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_16496){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_16496);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16568){var ex__13575__auto__ = e16568;
var statearr_16571_19925 = state_16496;
(statearr_16571_19925[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_16496[(4)]))){
var statearr_16572_19926 = state_16496;
(statearr_16572_19926[(1)] = cljs.core.first((state_16496[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19927 = state_16496;
state_16496 = G__19927;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_16496){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_16496);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16578 = f__15193__auto__();
(statearr_16578[(6)] = c__15191__auto___19908);

return statearr_16578;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__15191__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_16626){
var state_val_16627 = (state_16626[(1)]);
if((state_val_16627 === (7))){
var inst_16618 = (state_16626[(2)]);
var state_16626__$1 = state_16626;
var statearr_16628_19928 = state_16626__$1;
(statearr_16628_19928[(2)] = inst_16618);

(statearr_16628_19928[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (1))){
var inst_16585 = init;
var inst_16586 = inst_16585;
var state_16626__$1 = (function (){var statearr_16629 = state_16626;
(statearr_16629[(7)] = inst_16586);

return statearr_16629;
})();
var statearr_16630_19929 = state_16626__$1;
(statearr_16630_19929[(2)] = null);

(statearr_16630_19929[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (4))){
var inst_16597 = (state_16626[(8)]);
var inst_16597__$1 = (state_16626[(2)]);
var inst_16598 = (inst_16597__$1 == null);
var state_16626__$1 = (function (){var statearr_16631 = state_16626;
(statearr_16631[(8)] = inst_16597__$1);

return statearr_16631;
})();
if(cljs.core.truth_(inst_16598)){
var statearr_16632_19930 = state_16626__$1;
(statearr_16632_19930[(1)] = (5));

} else {
var statearr_16633_19931 = state_16626__$1;
(statearr_16633_19931[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (6))){
var inst_16586 = (state_16626[(7)]);
var inst_16597 = (state_16626[(8)]);
var inst_16605 = (state_16626[(9)]);
var inst_16605__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_16586,inst_16597) : f.call(null,inst_16586,inst_16597));
var inst_16606 = cljs.core.reduced_QMARK_(inst_16605__$1);
var state_16626__$1 = (function (){var statearr_16634 = state_16626;
(statearr_16634[(9)] = inst_16605__$1);

return statearr_16634;
})();
if(inst_16606){
var statearr_16637_19933 = state_16626__$1;
(statearr_16637_19933[(1)] = (8));

} else {
var statearr_16638_19934 = state_16626__$1;
(statearr_16638_19934[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (3))){
var inst_16624 = (state_16626[(2)]);
var state_16626__$1 = state_16626;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16626__$1,inst_16624);
} else {
if((state_val_16627 === (2))){
var state_16626__$1 = state_16626;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16626__$1,(4),ch);
} else {
if((state_val_16627 === (9))){
var inst_16605 = (state_16626[(9)]);
var inst_16586 = inst_16605;
var state_16626__$1 = (function (){var statearr_16639 = state_16626;
(statearr_16639[(7)] = inst_16586);

return statearr_16639;
})();
var statearr_16640_19935 = state_16626__$1;
(statearr_16640_19935[(2)] = null);

(statearr_16640_19935[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (5))){
var inst_16586 = (state_16626[(7)]);
var state_16626__$1 = state_16626;
var statearr_16641_19936 = state_16626__$1;
(statearr_16641_19936[(2)] = inst_16586);

(statearr_16641_19936[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (10))){
var inst_16615 = (state_16626[(2)]);
var state_16626__$1 = state_16626;
var statearr_16642_19937 = state_16626__$1;
(statearr_16642_19937[(2)] = inst_16615);

(statearr_16642_19937[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16627 === (8))){
var inst_16605 = (state_16626[(9)]);
var inst_16611 = cljs.core.deref(inst_16605);
var state_16626__$1 = state_16626;
var statearr_16643_19939 = state_16626__$1;
(statearr_16643_19939[(2)] = inst_16611);

(statearr_16643_19939[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__13572__auto__ = null;
var cljs$core$async$reduce_$_state_machine__13572__auto____0 = (function (){
var statearr_16647 = [null,null,null,null,null,null,null,null,null,null];
(statearr_16647[(0)] = cljs$core$async$reduce_$_state_machine__13572__auto__);

(statearr_16647[(1)] = (1));

return statearr_16647;
});
var cljs$core$async$reduce_$_state_machine__13572__auto____1 = (function (state_16626){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_16626);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16648){var ex__13575__auto__ = e16648;
var statearr_16650_19949 = state_16626;
(statearr_16650_19949[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_16626[(4)]))){
var statearr_16654_19950 = state_16626;
(statearr_16654_19950[(1)] = cljs.core.first((state_16626[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19951 = state_16626;
state_16626 = G__19951;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__13572__auto__ = function(state_16626){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__13572__auto____1.call(this,state_16626);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__13572__auto____0;
cljs$core$async$reduce_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__13572__auto____1;
return cljs$core$async$reduce_$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16658 = f__15193__auto__();
(statearr_16658[(6)] = c__15191__auto__);

return statearr_16658;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

return c__15191__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__15191__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_16674){
var state_val_16675 = (state_16674[(1)]);
if((state_val_16675 === (1))){
var inst_16669 = cljs.core.async.reduce(f__$1,init,ch);
var state_16674__$1 = state_16674;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16674__$1,(2),inst_16669);
} else {
if((state_val_16675 === (2))){
var inst_16671 = (state_16674[(2)]);
var inst_16672 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_16671) : f__$1.call(null,inst_16671));
var state_16674__$1 = state_16674;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16674__$1,inst_16672);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__13572__auto__ = null;
var cljs$core$async$transduce_$_state_machine__13572__auto____0 = (function (){
var statearr_16678 = [null,null,null,null,null,null,null];
(statearr_16678[(0)] = cljs$core$async$transduce_$_state_machine__13572__auto__);

(statearr_16678[(1)] = (1));

return statearr_16678;
});
var cljs$core$async$transduce_$_state_machine__13572__auto____1 = (function (state_16674){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_16674);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16679){var ex__13575__auto__ = e16679;
var statearr_16680_19954 = state_16674;
(statearr_16680_19954[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_16674[(4)]))){
var statearr_16681_19955 = state_16674;
(statearr_16681_19955[(1)] = cljs.core.first((state_16674[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19956 = state_16674;
state_16674 = G__19956;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__13572__auto__ = function(state_16674){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__13572__auto____1.call(this,state_16674);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__13572__auto____0;
cljs$core$async$transduce_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__13572__auto____1;
return cljs$core$async$transduce_$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16682 = f__15193__auto__();
(statearr_16682[(6)] = c__15191__auto__);

return statearr_16682;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

return c__15191__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__16689 = arguments.length;
switch (G__16689) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__15191__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_16721){
var state_val_16722 = (state_16721[(1)]);
if((state_val_16722 === (7))){
var inst_16701 = (state_16721[(2)]);
var state_16721__$1 = state_16721;
var statearr_16723_19964 = state_16721__$1;
(statearr_16723_19964[(2)] = inst_16701);

(statearr_16723_19964[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (1))){
var inst_16693 = cljs.core.seq(coll);
var inst_16695 = inst_16693;
var state_16721__$1 = (function (){var statearr_16724 = state_16721;
(statearr_16724[(7)] = inst_16695);

return statearr_16724;
})();
var statearr_16725_19966 = state_16721__$1;
(statearr_16725_19966[(2)] = null);

(statearr_16725_19966[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (4))){
var inst_16695 = (state_16721[(7)]);
var inst_16699 = cljs.core.first(inst_16695);
var state_16721__$1 = state_16721;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16721__$1,(7),ch,inst_16699);
} else {
if((state_val_16722 === (13))){
var inst_16715 = (state_16721[(2)]);
var state_16721__$1 = state_16721;
var statearr_16727_19967 = state_16721__$1;
(statearr_16727_19967[(2)] = inst_16715);

(statearr_16727_19967[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (6))){
var inst_16704 = (state_16721[(2)]);
var state_16721__$1 = state_16721;
if(cljs.core.truth_(inst_16704)){
var statearr_16728_19968 = state_16721__$1;
(statearr_16728_19968[(1)] = (8));

} else {
var statearr_16732_19969 = state_16721__$1;
(statearr_16732_19969[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (3))){
var inst_16719 = (state_16721[(2)]);
var state_16721__$1 = state_16721;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16721__$1,inst_16719);
} else {
if((state_val_16722 === (12))){
var state_16721__$1 = state_16721;
var statearr_16737_19970 = state_16721__$1;
(statearr_16737_19970[(2)] = null);

(statearr_16737_19970[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (2))){
var inst_16695 = (state_16721[(7)]);
var state_16721__$1 = state_16721;
if(cljs.core.truth_(inst_16695)){
var statearr_16738_19971 = state_16721__$1;
(statearr_16738_19971[(1)] = (4));

} else {
var statearr_16739_19972 = state_16721__$1;
(statearr_16739_19972[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (11))){
var inst_16712 = cljs.core.async.close_BANG_(ch);
var state_16721__$1 = state_16721;
var statearr_16740_19973 = state_16721__$1;
(statearr_16740_19973[(2)] = inst_16712);

(statearr_16740_19973[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (9))){
var state_16721__$1 = state_16721;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16741_19975 = state_16721__$1;
(statearr_16741_19975[(1)] = (11));

} else {
var statearr_16742_19977 = state_16721__$1;
(statearr_16742_19977[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (5))){
var inst_16695 = (state_16721[(7)]);
var state_16721__$1 = state_16721;
var statearr_16743_19981 = state_16721__$1;
(statearr_16743_19981[(2)] = inst_16695);

(statearr_16743_19981[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (10))){
var inst_16717 = (state_16721[(2)]);
var state_16721__$1 = state_16721;
var statearr_16748_19982 = state_16721__$1;
(statearr_16748_19982[(2)] = inst_16717);

(statearr_16748_19982[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16722 === (8))){
var inst_16695 = (state_16721[(7)]);
var inst_16707 = cljs.core.next(inst_16695);
var inst_16695__$1 = inst_16707;
var state_16721__$1 = (function (){var statearr_16752 = state_16721;
(statearr_16752[(7)] = inst_16695__$1);

return statearr_16752;
})();
var statearr_16753_19984 = state_16721__$1;
(statearr_16753_19984[(2)] = null);

(statearr_16753_19984[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_16757 = [null,null,null,null,null,null,null,null];
(statearr_16757[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_16757[(1)] = (1));

return statearr_16757;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_16721){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_16721);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e16758){var ex__13575__auto__ = e16758;
var statearr_16759_19987 = state_16721;
(statearr_16759_19987[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_16721[(4)]))){
var statearr_16760_19988 = state_16721;
(statearr_16760_19988[(1)] = cljs.core.first((state_16721[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19991 = state_16721;
state_16721 = G__19991;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_16721){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_16721);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_16764 = f__15193__auto__();
(statearr_16764[(6)] = c__15191__auto__);

return statearr_16764;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

return c__15191__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__16770 = arguments.length;
switch (G__16770) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_20004 = (function (_){
var x__5373__auto__ = (((_ == null))?null:_);
var m__5374__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5374__auto__.call(null,_));
} else {
var m__5372__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5372__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_20004(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_20006 = (function (m,ch,close_QMARK_){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5374__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5372__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5372__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_20006(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_20007 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_20007(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_20009 = (function (m){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5374__auto__.call(null,m));
} else {
var m__5372__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5372__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_20009(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16819 = (function (ch,cs,meta16820){
this.ch = ch;
this.cs = cs;
this.meta16820 = meta16820;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16821,meta16820__$1){
var self__ = this;
var _16821__$1 = this;
return (new cljs.core.async.t_cljs$core$async16819(self__.ch,self__.cs,meta16820__$1));
}));

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16821){
var self__ = this;
var _16821__$1 = this;
return self__.meta16820;
}));

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async16819.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async16819.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta16820","meta16820",-1730284569,null)], null);
}));

(cljs.core.async.t_cljs$core$async16819.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16819.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16819");

(cljs.core.async.t_cljs$core$async16819.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async16819");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16819.
 */
cljs.core.async.__GT_t_cljs$core$async16819 = (function cljs$core$async$__GT_t_cljs$core$async16819(ch,cs,meta16820){
return (new cljs.core.async.t_cljs$core$async16819(ch,cs,meta16820));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async16819(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__15191__auto___20014 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_17030){
var state_val_17031 = (state_17030[(1)]);
if((state_val_17031 === (7))){
var inst_17026 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17034_20015 = state_17030__$1;
(statearr_17034_20015[(2)] = inst_17026);

(statearr_17034_20015[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (20))){
var inst_16909 = (state_17030[(7)]);
var inst_16921 = cljs.core.first(inst_16909);
var inst_16922 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16921,(0),null);
var inst_16923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16921,(1),null);
var state_17030__$1 = (function (){var statearr_17043 = state_17030;
(statearr_17043[(8)] = inst_16922);

return statearr_17043;
})();
if(cljs.core.truth_(inst_16923)){
var statearr_17047_20016 = state_17030__$1;
(statearr_17047_20016[(1)] = (22));

} else {
var statearr_17054_20017 = state_17030__$1;
(statearr_17054_20017[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (27))){
var inst_16963 = (state_17030[(9)]);
var inst_16965 = (state_17030[(10)]);
var inst_16970 = (state_17030[(11)]);
var inst_16877 = (state_17030[(12)]);
var inst_16970__$1 = cljs.core._nth(inst_16963,inst_16965);
var inst_16971 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16970__$1,inst_16877,done);
var state_17030__$1 = (function (){var statearr_17063 = state_17030;
(statearr_17063[(11)] = inst_16970__$1);

return statearr_17063;
})();
if(cljs.core.truth_(inst_16971)){
var statearr_17064_20022 = state_17030__$1;
(statearr_17064_20022[(1)] = (30));

} else {
var statearr_17065_20023 = state_17030__$1;
(statearr_17065_20023[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (1))){
var state_17030__$1 = state_17030;
var statearr_17066_20024 = state_17030__$1;
(statearr_17066_20024[(2)] = null);

(statearr_17066_20024[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (24))){
var inst_16909 = (state_17030[(7)]);
var inst_16932 = (state_17030[(2)]);
var inst_16933 = cljs.core.next(inst_16909);
var inst_16886 = inst_16933;
var inst_16887 = null;
var inst_16888 = (0);
var inst_16889 = (0);
var state_17030__$1 = (function (){var statearr_17072 = state_17030;
(statearr_17072[(13)] = inst_16932);

(statearr_17072[(14)] = inst_16886);

(statearr_17072[(15)] = inst_16887);

(statearr_17072[(16)] = inst_16888);

(statearr_17072[(17)] = inst_16889);

return statearr_17072;
})();
var statearr_17073_20026 = state_17030__$1;
(statearr_17073_20026[(2)] = null);

(statearr_17073_20026[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (39))){
var state_17030__$1 = state_17030;
var statearr_17077_20027 = state_17030__$1;
(statearr_17077_20027[(2)] = null);

(statearr_17077_20027[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (4))){
var inst_16877 = (state_17030[(12)]);
var inst_16877__$1 = (state_17030[(2)]);
var inst_16878 = (inst_16877__$1 == null);
var state_17030__$1 = (function (){var statearr_17078 = state_17030;
(statearr_17078[(12)] = inst_16877__$1);

return statearr_17078;
})();
if(cljs.core.truth_(inst_16878)){
var statearr_17079_20034 = state_17030__$1;
(statearr_17079_20034[(1)] = (5));

} else {
var statearr_17080_20035 = state_17030__$1;
(statearr_17080_20035[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (15))){
var inst_16889 = (state_17030[(17)]);
var inst_16886 = (state_17030[(14)]);
var inst_16887 = (state_17030[(15)]);
var inst_16888 = (state_17030[(16)]);
var inst_16905 = (state_17030[(2)]);
var inst_16906 = (inst_16889 + (1));
var tmp17074 = inst_16886;
var tmp17075 = inst_16887;
var tmp17076 = inst_16888;
var inst_16886__$1 = tmp17074;
var inst_16887__$1 = tmp17075;
var inst_16888__$1 = tmp17076;
var inst_16889__$1 = inst_16906;
var state_17030__$1 = (function (){var statearr_17081 = state_17030;
(statearr_17081[(18)] = inst_16905);

(statearr_17081[(14)] = inst_16886__$1);

(statearr_17081[(15)] = inst_16887__$1);

(statearr_17081[(16)] = inst_16888__$1);

(statearr_17081[(17)] = inst_16889__$1);

return statearr_17081;
})();
var statearr_17082_20036 = state_17030__$1;
(statearr_17082_20036[(2)] = null);

(statearr_17082_20036[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (21))){
var inst_16940 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17092_20037 = state_17030__$1;
(statearr_17092_20037[(2)] = inst_16940);

(statearr_17092_20037[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (31))){
var inst_16970 = (state_17030[(11)]);
var inst_16974 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16970);
var state_17030__$1 = state_17030;
var statearr_17095_20038 = state_17030__$1;
(statearr_17095_20038[(2)] = inst_16974);

(statearr_17095_20038[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (32))){
var inst_16965 = (state_17030[(10)]);
var inst_16962 = (state_17030[(19)]);
var inst_16963 = (state_17030[(9)]);
var inst_16964 = (state_17030[(20)]);
var inst_16976 = (state_17030[(2)]);
var inst_16977 = (inst_16965 + (1));
var tmp17085 = inst_16963;
var tmp17086 = inst_16962;
var tmp17087 = inst_16964;
var inst_16962__$1 = tmp17086;
var inst_16963__$1 = tmp17085;
var inst_16964__$1 = tmp17087;
var inst_16965__$1 = inst_16977;
var state_17030__$1 = (function (){var statearr_17096 = state_17030;
(statearr_17096[(21)] = inst_16976);

(statearr_17096[(19)] = inst_16962__$1);

(statearr_17096[(9)] = inst_16963__$1);

(statearr_17096[(20)] = inst_16964__$1);

(statearr_17096[(10)] = inst_16965__$1);

return statearr_17096;
})();
var statearr_17100_20039 = state_17030__$1;
(statearr_17100_20039[(2)] = null);

(statearr_17100_20039[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (40))){
var inst_16993 = (state_17030[(22)]);
var inst_17000 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_16993);
var state_17030__$1 = state_17030;
var statearr_17105_20040 = state_17030__$1;
(statearr_17105_20040[(2)] = inst_17000);

(statearr_17105_20040[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (33))){
var inst_16980 = (state_17030[(23)]);
var inst_16983 = cljs.core.chunked_seq_QMARK_(inst_16980);
var state_17030__$1 = state_17030;
if(inst_16983){
var statearr_17106_20041 = state_17030__$1;
(statearr_17106_20041[(1)] = (36));

} else {
var statearr_17107_20042 = state_17030__$1;
(statearr_17107_20042[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (13))){
var inst_16899 = (state_17030[(24)]);
var inst_16902 = cljs.core.async.close_BANG_(inst_16899);
var state_17030__$1 = state_17030;
var statearr_17110_20043 = state_17030__$1;
(statearr_17110_20043[(2)] = inst_16902);

(statearr_17110_20043[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (22))){
var inst_16922 = (state_17030[(8)]);
var inst_16929 = cljs.core.async.close_BANG_(inst_16922);
var state_17030__$1 = state_17030;
var statearr_17116_20044 = state_17030__$1;
(statearr_17116_20044[(2)] = inst_16929);

(statearr_17116_20044[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (36))){
var inst_16980 = (state_17030[(23)]);
var inst_16987 = cljs.core.chunk_first(inst_16980);
var inst_16988 = cljs.core.chunk_rest(inst_16980);
var inst_16989 = cljs.core.count(inst_16987);
var inst_16962 = inst_16988;
var inst_16963 = inst_16987;
var inst_16964 = inst_16989;
var inst_16965 = (0);
var state_17030__$1 = (function (){var statearr_17118 = state_17030;
(statearr_17118[(19)] = inst_16962);

(statearr_17118[(9)] = inst_16963);

(statearr_17118[(20)] = inst_16964);

(statearr_17118[(10)] = inst_16965);

return statearr_17118;
})();
var statearr_17119_20054 = state_17030__$1;
(statearr_17119_20054[(2)] = null);

(statearr_17119_20054[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (41))){
var inst_16980 = (state_17030[(23)]);
var inst_17002 = (state_17030[(2)]);
var inst_17003 = cljs.core.next(inst_16980);
var inst_16962 = inst_17003;
var inst_16963 = null;
var inst_16964 = (0);
var inst_16965 = (0);
var state_17030__$1 = (function (){var statearr_17129 = state_17030;
(statearr_17129[(25)] = inst_17002);

(statearr_17129[(19)] = inst_16962);

(statearr_17129[(9)] = inst_16963);

(statearr_17129[(20)] = inst_16964);

(statearr_17129[(10)] = inst_16965);

return statearr_17129;
})();
var statearr_17132_20059 = state_17030__$1;
(statearr_17132_20059[(2)] = null);

(statearr_17132_20059[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (43))){
var state_17030__$1 = state_17030;
var statearr_17141_20060 = state_17030__$1;
(statearr_17141_20060[(2)] = null);

(statearr_17141_20060[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (29))){
var inst_17014 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17144_20061 = state_17030__$1;
(statearr_17144_20061[(2)] = inst_17014);

(statearr_17144_20061[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (44))){
var inst_17023 = (state_17030[(2)]);
var state_17030__$1 = (function (){var statearr_17150 = state_17030;
(statearr_17150[(26)] = inst_17023);

return statearr_17150;
})();
var statearr_17154_20065 = state_17030__$1;
(statearr_17154_20065[(2)] = null);

(statearr_17154_20065[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (6))){
var inst_16950 = (state_17030[(27)]);
var inst_16949 = cljs.core.deref(cs);
var inst_16950__$1 = cljs.core.keys(inst_16949);
var inst_16951 = cljs.core.count(inst_16950__$1);
var inst_16952 = cljs.core.reset_BANG_(dctr,inst_16951);
var inst_16961 = cljs.core.seq(inst_16950__$1);
var inst_16962 = inst_16961;
var inst_16963 = null;
var inst_16964 = (0);
var inst_16965 = (0);
var state_17030__$1 = (function (){var statearr_17160 = state_17030;
(statearr_17160[(27)] = inst_16950__$1);

(statearr_17160[(28)] = inst_16952);

(statearr_17160[(19)] = inst_16962);

(statearr_17160[(9)] = inst_16963);

(statearr_17160[(20)] = inst_16964);

(statearr_17160[(10)] = inst_16965);

return statearr_17160;
})();
var statearr_17163_20067 = state_17030__$1;
(statearr_17163_20067[(2)] = null);

(statearr_17163_20067[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (28))){
var inst_16962 = (state_17030[(19)]);
var inst_16980 = (state_17030[(23)]);
var inst_16980__$1 = cljs.core.seq(inst_16962);
var state_17030__$1 = (function (){var statearr_17166 = state_17030;
(statearr_17166[(23)] = inst_16980__$1);

return statearr_17166;
})();
if(inst_16980__$1){
var statearr_17170_20069 = state_17030__$1;
(statearr_17170_20069[(1)] = (33));

} else {
var statearr_17171_20070 = state_17030__$1;
(statearr_17171_20070[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (25))){
var inst_16965 = (state_17030[(10)]);
var inst_16964 = (state_17030[(20)]);
var inst_16967 = (inst_16965 < inst_16964);
var inst_16968 = inst_16967;
var state_17030__$1 = state_17030;
if(cljs.core.truth_(inst_16968)){
var statearr_17172_20071 = state_17030__$1;
(statearr_17172_20071[(1)] = (27));

} else {
var statearr_17173_20072 = state_17030__$1;
(statearr_17173_20072[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (34))){
var state_17030__$1 = state_17030;
var statearr_17175_20073 = state_17030__$1;
(statearr_17175_20073[(2)] = null);

(statearr_17175_20073[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (17))){
var state_17030__$1 = state_17030;
var statearr_17180_20076 = state_17030__$1;
(statearr_17180_20076[(2)] = null);

(statearr_17180_20076[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (3))){
var inst_17028 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17030__$1,inst_17028);
} else {
if((state_val_17031 === (12))){
var inst_16945 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17185_20079 = state_17030__$1;
(statearr_17185_20079[(2)] = inst_16945);

(statearr_17185_20079[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (2))){
var state_17030__$1 = state_17030;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17030__$1,(4),ch);
} else {
if((state_val_17031 === (23))){
var state_17030__$1 = state_17030;
var statearr_17190_20080 = state_17030__$1;
(statearr_17190_20080[(2)] = null);

(statearr_17190_20080[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (35))){
var inst_17009 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17192_20081 = state_17030__$1;
(statearr_17192_20081[(2)] = inst_17009);

(statearr_17192_20081[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (19))){
var inst_16909 = (state_17030[(7)]);
var inst_16913 = cljs.core.chunk_first(inst_16909);
var inst_16914 = cljs.core.chunk_rest(inst_16909);
var inst_16915 = cljs.core.count(inst_16913);
var inst_16886 = inst_16914;
var inst_16887 = inst_16913;
var inst_16888 = inst_16915;
var inst_16889 = (0);
var state_17030__$1 = (function (){var statearr_17194 = state_17030;
(statearr_17194[(14)] = inst_16886);

(statearr_17194[(15)] = inst_16887);

(statearr_17194[(16)] = inst_16888);

(statearr_17194[(17)] = inst_16889);

return statearr_17194;
})();
var statearr_17196_20082 = state_17030__$1;
(statearr_17196_20082[(2)] = null);

(statearr_17196_20082[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (11))){
var inst_16886 = (state_17030[(14)]);
var inst_16909 = (state_17030[(7)]);
var inst_16909__$1 = cljs.core.seq(inst_16886);
var state_17030__$1 = (function (){var statearr_17207 = state_17030;
(statearr_17207[(7)] = inst_16909__$1);

return statearr_17207;
})();
if(inst_16909__$1){
var statearr_17212_20086 = state_17030__$1;
(statearr_17212_20086[(1)] = (16));

} else {
var statearr_17216_20087 = state_17030__$1;
(statearr_17216_20087[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (9))){
var inst_16947 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17217_20089 = state_17030__$1;
(statearr_17217_20089[(2)] = inst_16947);

(statearr_17217_20089[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (5))){
var inst_16884 = cljs.core.deref(cs);
var inst_16885 = cljs.core.seq(inst_16884);
var inst_16886 = inst_16885;
var inst_16887 = null;
var inst_16888 = (0);
var inst_16889 = (0);
var state_17030__$1 = (function (){var statearr_17225 = state_17030;
(statearr_17225[(14)] = inst_16886);

(statearr_17225[(15)] = inst_16887);

(statearr_17225[(16)] = inst_16888);

(statearr_17225[(17)] = inst_16889);

return statearr_17225;
})();
var statearr_17229_20090 = state_17030__$1;
(statearr_17229_20090[(2)] = null);

(statearr_17229_20090[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (14))){
var state_17030__$1 = state_17030;
var statearr_17232_20091 = state_17030__$1;
(statearr_17232_20091[(2)] = null);

(statearr_17232_20091[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (45))){
var inst_17020 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17238_20092 = state_17030__$1;
(statearr_17238_20092[(2)] = inst_17020);

(statearr_17238_20092[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (26))){
var inst_16950 = (state_17030[(27)]);
var inst_17016 = (state_17030[(2)]);
var inst_17017 = cljs.core.seq(inst_16950);
var state_17030__$1 = (function (){var statearr_17250 = state_17030;
(statearr_17250[(29)] = inst_17016);

return statearr_17250;
})();
if(inst_17017){
var statearr_17257_20093 = state_17030__$1;
(statearr_17257_20093[(1)] = (42));

} else {
var statearr_17259_20094 = state_17030__$1;
(statearr_17259_20094[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (16))){
var inst_16909 = (state_17030[(7)]);
var inst_16911 = cljs.core.chunked_seq_QMARK_(inst_16909);
var state_17030__$1 = state_17030;
if(inst_16911){
var statearr_17262_20095 = state_17030__$1;
(statearr_17262_20095[(1)] = (19));

} else {
var statearr_17265_20097 = state_17030__$1;
(statearr_17265_20097[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (38))){
var inst_17006 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17269_20098 = state_17030__$1;
(statearr_17269_20098[(2)] = inst_17006);

(statearr_17269_20098[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (30))){
var state_17030__$1 = state_17030;
var statearr_17270_20099 = state_17030__$1;
(statearr_17270_20099[(2)] = null);

(statearr_17270_20099[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (10))){
var inst_16887 = (state_17030[(15)]);
var inst_16889 = (state_17030[(17)]);
var inst_16897 = cljs.core._nth(inst_16887,inst_16889);
var inst_16899 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16897,(0),null);
var inst_16900 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_16897,(1),null);
var state_17030__$1 = (function (){var statearr_17273 = state_17030;
(statearr_17273[(24)] = inst_16899);

return statearr_17273;
})();
if(cljs.core.truth_(inst_16900)){
var statearr_17274_20104 = state_17030__$1;
(statearr_17274_20104[(1)] = (13));

} else {
var statearr_17275_20105 = state_17030__$1;
(statearr_17275_20105[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (18))){
var inst_16943 = (state_17030[(2)]);
var state_17030__$1 = state_17030;
var statearr_17276_20106 = state_17030__$1;
(statearr_17276_20106[(2)] = inst_16943);

(statearr_17276_20106[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (42))){
var state_17030__$1 = state_17030;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17030__$1,(45),dchan);
} else {
if((state_val_17031 === (37))){
var inst_16980 = (state_17030[(23)]);
var inst_16993 = (state_17030[(22)]);
var inst_16877 = (state_17030[(12)]);
var inst_16993__$1 = cljs.core.first(inst_16980);
var inst_16994 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_16993__$1,inst_16877,done);
var state_17030__$1 = (function (){var statearr_17277 = state_17030;
(statearr_17277[(22)] = inst_16993__$1);

return statearr_17277;
})();
if(cljs.core.truth_(inst_16994)){
var statearr_17282_20108 = state_17030__$1;
(statearr_17282_20108[(1)] = (39));

} else {
var statearr_17283_20111 = state_17030__$1;
(statearr_17283_20111[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17031 === (8))){
var inst_16889 = (state_17030[(17)]);
var inst_16888 = (state_17030[(16)]);
var inst_16891 = (inst_16889 < inst_16888);
var inst_16892 = inst_16891;
var state_17030__$1 = state_17030;
if(cljs.core.truth_(inst_16892)){
var statearr_17291_20112 = state_17030__$1;
(statearr_17291_20112[(1)] = (10));

} else {
var statearr_17294_20113 = state_17030__$1;
(statearr_17294_20113[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__13572__auto__ = null;
var cljs$core$async$mult_$_state_machine__13572__auto____0 = (function (){
var statearr_17295 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17295[(0)] = cljs$core$async$mult_$_state_machine__13572__auto__);

(statearr_17295[(1)] = (1));

return statearr_17295;
});
var cljs$core$async$mult_$_state_machine__13572__auto____1 = (function (state_17030){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_17030);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e17296){var ex__13575__auto__ = e17296;
var statearr_17297_20114 = state_17030;
(statearr_17297_20114[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_17030[(4)]))){
var statearr_17298_20115 = state_17030;
(statearr_17298_20115[(1)] = cljs.core.first((state_17030[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20116 = state_17030;
state_17030 = G__20116;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__13572__auto__ = function(state_17030){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__13572__auto____1.call(this,state_17030);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__13572__auto____0;
cljs$core$async$mult_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__13572__auto____1;
return cljs$core$async$mult_$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_17302 = f__15193__auto__();
(statearr_17302[(6)] = c__15191__auto___20014);

return statearr_17302;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__17315 = arguments.length;
switch (G__17315) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_20124 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_20124(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_20125 = (function (m,ch){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5374__auto__.call(null,m,ch));
} else {
var m__5372__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5372__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_20125(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_20126 = (function (m){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5374__auto__.call(null,m));
} else {
var m__5372__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5372__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_20126(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_20128 = (function (m,state_map){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5374__auto__.call(null,m,state_map));
} else {
var m__5372__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5372__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_20128(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_20134 = (function (m,mode){
var x__5373__auto__ = (((m == null))?null:m);
var m__5374__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5374__auto__.call(null,m,mode));
} else {
var m__5372__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5372__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_20134(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5755__auto__ = [];
var len__5749__auto___20139 = arguments.length;
var i__5750__auto___20141 = (0);
while(true){
if((i__5750__auto___20141 < len__5749__auto___20139)){
args__5755__auto__.push((arguments[i__5750__auto___20141]));

var G__20143 = (i__5750__auto___20141 + (1));
i__5750__auto___20141 = G__20143;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((3) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5756__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__17385){
var map__17386 = p__17385;
var map__17386__$1 = cljs.core.__destructure_map(map__17386);
var opts = map__17386__$1;
var statearr_17387_20149 = state;
(statearr_17387_20149[(1)] = cont_block);


var temp__5823__auto__ = cljs.core.async.do_alts((function (val){
var statearr_17389_20150 = state;
(statearr_17389_20150[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5823__auto__)){
var cb = temp__5823__auto__;
var statearr_17393_20151 = state;
(statearr_17393_20151[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq17375){
var G__17376 = cljs.core.first(seq17375);
var seq17375__$1 = cljs.core.next(seq17375);
var G__17377 = cljs.core.first(seq17375__$1);
var seq17375__$2 = cljs.core.next(seq17375__$1);
var G__17378 = cljs.core.first(seq17375__$2);
var seq17375__$3 = cljs.core.next(seq17375__$2);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__17376,G__17377,G__17378,seq17375__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17412 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17413){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta17413 = meta17413;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17414,meta17413__$1){
var self__ = this;
var _17414__$1 = this;
return (new cljs.core.async.t_cljs$core$async17412(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta17413__$1));
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17414){
var self__ = this;
var _17414__$1 = this;
return self__.meta17413;
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17412.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async17412.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta17413","meta17413",-1802502905,null)], null);
}));

(cljs.core.async.t_cljs$core$async17412.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17412.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17412");

(cljs.core.async.t_cljs$core$async17412.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async17412");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17412.
 */
cljs.core.async.__GT_t_cljs$core$async17412 = (function cljs$core$async$__GT_t_cljs$core$async17412(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17413){
return (new cljs.core.async.t_cljs$core$async17412(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta17413));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async17412(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__15191__auto___20168 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_17568){
var state_val_17569 = (state_17568[(1)]);
if((state_val_17569 === (7))){
var inst_17515 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
if(cljs.core.truth_(inst_17515)){
var statearr_17574_20169 = state_17568__$1;
(statearr_17574_20169[(1)] = (8));

} else {
var statearr_17575_20170 = state_17568__$1;
(statearr_17575_20170[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (20))){
var inst_17508 = (state_17568[(7)]);
var state_17568__$1 = state_17568;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17568__$1,(23),out,inst_17508);
} else {
if((state_val_17569 === (1))){
var inst_17477 = calc_state();
var inst_17481 = cljs.core.__destructure_map(inst_17477);
var inst_17482 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17481,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_17484 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17481,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_17486 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17481,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_17487 = inst_17477;
var state_17568__$1 = (function (){var statearr_17579 = state_17568;
(statearr_17579[(8)] = inst_17482);

(statearr_17579[(9)] = inst_17484);

(statearr_17579[(10)] = inst_17486);

(statearr_17579[(11)] = inst_17487);

return statearr_17579;
})();
var statearr_17580_20171 = state_17568__$1;
(statearr_17580_20171[(2)] = null);

(statearr_17580_20171[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (24))){
var inst_17497 = (state_17568[(12)]);
var inst_17487 = inst_17497;
var state_17568__$1 = (function (){var statearr_17582 = state_17568;
(statearr_17582[(11)] = inst_17487);

return statearr_17582;
})();
var statearr_17583_20172 = state_17568__$1;
(statearr_17583_20172[(2)] = null);

(statearr_17583_20172[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (4))){
var inst_17508 = (state_17568[(7)]);
var inst_17510 = (state_17568[(13)]);
var inst_17507 = (state_17568[(2)]);
var inst_17508__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17507,(0),null);
var inst_17509 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17507,(1),null);
var inst_17510__$1 = (inst_17508__$1 == null);
var state_17568__$1 = (function (){var statearr_17585 = state_17568;
(statearr_17585[(7)] = inst_17508__$1);

(statearr_17585[(14)] = inst_17509);

(statearr_17585[(13)] = inst_17510__$1);

return statearr_17585;
})();
if(cljs.core.truth_(inst_17510__$1)){
var statearr_17591_20173 = state_17568__$1;
(statearr_17591_20173[(1)] = (5));

} else {
var statearr_17595_20174 = state_17568__$1;
(statearr_17595_20174[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (15))){
var inst_17500 = (state_17568[(15)]);
var inst_17531 = (state_17568[(16)]);
var inst_17531__$1 = cljs.core.empty_QMARK_(inst_17500);
var state_17568__$1 = (function (){var statearr_17597 = state_17568;
(statearr_17597[(16)] = inst_17531__$1);

return statearr_17597;
})();
if(inst_17531__$1){
var statearr_17599_20175 = state_17568__$1;
(statearr_17599_20175[(1)] = (17));

} else {
var statearr_17603_20177 = state_17568__$1;
(statearr_17603_20177[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (21))){
var inst_17497 = (state_17568[(12)]);
var inst_17487 = inst_17497;
var state_17568__$1 = (function (){var statearr_17605 = state_17568;
(statearr_17605[(11)] = inst_17487);

return statearr_17605;
})();
var statearr_17606_20178 = state_17568__$1;
(statearr_17606_20178[(2)] = null);

(statearr_17606_20178[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (13))){
var inst_17523 = (state_17568[(2)]);
var inst_17524 = calc_state();
var inst_17487 = inst_17524;
var state_17568__$1 = (function (){var statearr_17607 = state_17568;
(statearr_17607[(17)] = inst_17523);

(statearr_17607[(11)] = inst_17487);

return statearr_17607;
})();
var statearr_17608_20179 = state_17568__$1;
(statearr_17608_20179[(2)] = null);

(statearr_17608_20179[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (22))){
var inst_17554 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
var statearr_17609_20180 = state_17568__$1;
(statearr_17609_20180[(2)] = inst_17554);

(statearr_17609_20180[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (6))){
var inst_17509 = (state_17568[(14)]);
var inst_17513 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_17509,change);
var state_17568__$1 = state_17568;
var statearr_17614_20181 = state_17568__$1;
(statearr_17614_20181[(2)] = inst_17513);

(statearr_17614_20181[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (25))){
var state_17568__$1 = state_17568;
var statearr_17615_20182 = state_17568__$1;
(statearr_17615_20182[(2)] = null);

(statearr_17615_20182[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (17))){
var inst_17501 = (state_17568[(18)]);
var inst_17509 = (state_17568[(14)]);
var inst_17533 = (inst_17501.cljs$core$IFn$_invoke$arity$1 ? inst_17501.cljs$core$IFn$_invoke$arity$1(inst_17509) : inst_17501.call(null,inst_17509));
var inst_17534 = cljs.core.not(inst_17533);
var state_17568__$1 = state_17568;
var statearr_17618_20183 = state_17568__$1;
(statearr_17618_20183[(2)] = inst_17534);

(statearr_17618_20183[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (3))){
var inst_17558 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17568__$1,inst_17558);
} else {
if((state_val_17569 === (12))){
var state_17568__$1 = state_17568;
var statearr_17621_20184 = state_17568__$1;
(statearr_17621_20184[(2)] = null);

(statearr_17621_20184[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (2))){
var inst_17487 = (state_17568[(11)]);
var inst_17497 = (state_17568[(12)]);
var inst_17497__$1 = cljs.core.__destructure_map(inst_17487);
var inst_17500 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17497__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_17501 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17497__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_17502 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17497__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_17568__$1 = (function (){var statearr_17622 = state_17568;
(statearr_17622[(12)] = inst_17497__$1);

(statearr_17622[(15)] = inst_17500);

(statearr_17622[(18)] = inst_17501);

return statearr_17622;
})();
return cljs.core.async.ioc_alts_BANG_(state_17568__$1,(4),inst_17502);
} else {
if((state_val_17569 === (23))){
var inst_17542 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
if(cljs.core.truth_(inst_17542)){
var statearr_17624_20191 = state_17568__$1;
(statearr_17624_20191[(1)] = (24));

} else {
var statearr_17625_20192 = state_17568__$1;
(statearr_17625_20192[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (19))){
var inst_17537 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
var statearr_17628_20195 = state_17568__$1;
(statearr_17628_20195[(2)] = inst_17537);

(statearr_17628_20195[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (11))){
var inst_17509 = (state_17568[(14)]);
var inst_17519 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_17509);
var state_17568__$1 = state_17568;
var statearr_17634_20196 = state_17568__$1;
(statearr_17634_20196[(2)] = inst_17519);

(statearr_17634_20196[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (9))){
var inst_17500 = (state_17568[(15)]);
var inst_17509 = (state_17568[(14)]);
var inst_17528 = (state_17568[(19)]);
var inst_17528__$1 = (inst_17500.cljs$core$IFn$_invoke$arity$1 ? inst_17500.cljs$core$IFn$_invoke$arity$1(inst_17509) : inst_17500.call(null,inst_17509));
var state_17568__$1 = (function (){var statearr_17636 = state_17568;
(statearr_17636[(19)] = inst_17528__$1);

return statearr_17636;
})();
if(cljs.core.truth_(inst_17528__$1)){
var statearr_17638_20204 = state_17568__$1;
(statearr_17638_20204[(1)] = (14));

} else {
var statearr_17639_20206 = state_17568__$1;
(statearr_17639_20206[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (5))){
var inst_17510 = (state_17568[(13)]);
var state_17568__$1 = state_17568;
var statearr_17641_20210 = state_17568__$1;
(statearr_17641_20210[(2)] = inst_17510);

(statearr_17641_20210[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (14))){
var inst_17528 = (state_17568[(19)]);
var state_17568__$1 = state_17568;
var statearr_17642_20214 = state_17568__$1;
(statearr_17642_20214[(2)] = inst_17528);

(statearr_17642_20214[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (26))){
var inst_17550 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
var statearr_17645_20220 = state_17568__$1;
(statearr_17645_20220[(2)] = inst_17550);

(statearr_17645_20220[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (16))){
var inst_17539 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
if(cljs.core.truth_(inst_17539)){
var statearr_17646_20225 = state_17568__$1;
(statearr_17646_20225[(1)] = (20));

} else {
var statearr_17647_20226 = state_17568__$1;
(statearr_17647_20226[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (10))){
var inst_17556 = (state_17568[(2)]);
var state_17568__$1 = state_17568;
var statearr_17648_20227 = state_17568__$1;
(statearr_17648_20227[(2)] = inst_17556);

(statearr_17648_20227[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (18))){
var inst_17531 = (state_17568[(16)]);
var state_17568__$1 = state_17568;
var statearr_17652_20231 = state_17568__$1;
(statearr_17652_20231[(2)] = inst_17531);

(statearr_17652_20231[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17569 === (8))){
var inst_17508 = (state_17568[(7)]);
var inst_17517 = (inst_17508 == null);
var state_17568__$1 = state_17568;
if(cljs.core.truth_(inst_17517)){
var statearr_17658_20235 = state_17568__$1;
(statearr_17658_20235[(1)] = (11));

} else {
var statearr_17659_20236 = state_17568__$1;
(statearr_17659_20236[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__13572__auto__ = null;
var cljs$core$async$mix_$_state_machine__13572__auto____0 = (function (){
var statearr_17677 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17677[(0)] = cljs$core$async$mix_$_state_machine__13572__auto__);

(statearr_17677[(1)] = (1));

return statearr_17677;
});
var cljs$core$async$mix_$_state_machine__13572__auto____1 = (function (state_17568){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_17568);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e17685){var ex__13575__auto__ = e17685;
var statearr_17690_20246 = state_17568;
(statearr_17690_20246[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_17568[(4)]))){
var statearr_17691_20247 = state_17568;
(statearr_17691_20247[(1)] = cljs.core.first((state_17568[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20250 = state_17568;
state_17568 = G__20250;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__13572__auto__ = function(state_17568){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__13572__auto____1.call(this,state_17568);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__13572__auto____0;
cljs$core$async$mix_$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__13572__auto____1;
return cljs$core$async$mix_$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_17709 = f__15193__auto__();
(statearr_17709[(6)] = c__15191__auto___20168);

return statearr_17709;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_20255 = (function (p,v,ch,close_QMARK_){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5374__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5372__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5372__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_20255(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_20258 = (function (p,v,ch){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5374__auto__.call(null,p,v,ch));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5372__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_20258(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_20264 = (function() {
var G__20265 = null;
var G__20265__1 = (function (p){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5374__auto__.call(null,p));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5372__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__20265__2 = (function (p,v){
var x__5373__auto__ = (((p == null))?null:p);
var m__5374__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5374__auto__.call(null,p,v));
} else {
var m__5372__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5372__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__20265 = function(p,v){
switch(arguments.length){
case 1:
return G__20265__1.call(this,p);
case 2:
return G__20265__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__20265.cljs$core$IFn$_invoke$arity$1 = G__20265__1;
G__20265.cljs$core$IFn$_invoke$arity$2 = G__20265__2;
return G__20265;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__17845 = arguments.length;
switch (G__17845) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_20264(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_20264(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17887 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta17888){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta17888 = meta17888;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17889,meta17888__$1){
var self__ = this;
var _17889__$1 = this;
return (new cljs.core.async.t_cljs$core$async17887(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta17888__$1));
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17889){
var self__ = this;
var _17889__$1 = this;
return self__.meta17888;
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5823__auto__)){
var m = temp__5823__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async17887.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async17887.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta17888","meta17888",1700792885,null)], null);
}));

(cljs.core.async.t_cljs$core$async17887.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17887.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17887");

(cljs.core.async.t_cljs$core$async17887.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async17887");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17887.
 */
cljs.core.async.__GT_t_cljs$core$async17887 = (function cljs$core$async$__GT_t_cljs$core$async17887(ch,topic_fn,buf_fn,mults,ensure_mult,meta17888){
return (new cljs.core.async.t_cljs$core$async17887(ch,topic_fn,buf_fn,mults,ensure_mult,meta17888));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__17869 = arguments.length;
switch (G__17869) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5025__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__17865_SHARP_){
if(cljs.core.truth_((p1__17865_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__17865_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__17865_SHARP_.call(null,topic)))){
return p1__17865_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__17865_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async17887(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__15191__auto___20293 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_18021){
var state_val_18023 = (state_18021[(1)]);
if((state_val_18023 === (7))){
var inst_18009 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18036_20300 = state_18021__$1;
(statearr_18036_20300[(2)] = inst_18009);

(statearr_18036_20300[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (20))){
var state_18021__$1 = state_18021;
var statearr_18037_20301 = state_18021__$1;
(statearr_18037_20301[(2)] = null);

(statearr_18037_20301[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (1))){
var state_18021__$1 = state_18021;
var statearr_18051_20303 = state_18021__$1;
(statearr_18051_20303[(2)] = null);

(statearr_18051_20303[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (24))){
var inst_17990 = (state_18021[(7)]);
var inst_18001 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_17990);
var state_18021__$1 = state_18021;
var statearr_18055_20308 = state_18021__$1;
(statearr_18055_20308[(2)] = inst_18001);

(statearr_18055_20308[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (4))){
var inst_17917 = (state_18021[(8)]);
var inst_17917__$1 = (state_18021[(2)]);
var inst_17918 = (inst_17917__$1 == null);
var state_18021__$1 = (function (){var statearr_18057 = state_18021;
(statearr_18057[(8)] = inst_17917__$1);

return statearr_18057;
})();
if(cljs.core.truth_(inst_17918)){
var statearr_18059_20313 = state_18021__$1;
(statearr_18059_20313[(1)] = (5));

} else {
var statearr_18062_20315 = state_18021__$1;
(statearr_18062_20315[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (15))){
var inst_17983 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18069_20321 = state_18021__$1;
(statearr_18069_20321[(2)] = inst_17983);

(statearr_18069_20321[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (21))){
var inst_18006 = (state_18021[(2)]);
var state_18021__$1 = (function (){var statearr_18070 = state_18021;
(statearr_18070[(9)] = inst_18006);

return statearr_18070;
})();
var statearr_18071_20325 = state_18021__$1;
(statearr_18071_20325[(2)] = null);

(statearr_18071_20325[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (13))){
var inst_17962 = (state_18021[(10)]);
var inst_17964 = cljs.core.chunked_seq_QMARK_(inst_17962);
var state_18021__$1 = state_18021;
if(inst_17964){
var statearr_18072_20326 = state_18021__$1;
(statearr_18072_20326[(1)] = (16));

} else {
var statearr_18073_20327 = state_18021__$1;
(statearr_18073_20327[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (22))){
var inst_17998 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
if(cljs.core.truth_(inst_17998)){
var statearr_18084_20329 = state_18021__$1;
(statearr_18084_20329[(1)] = (23));

} else {
var statearr_18088_20330 = state_18021__$1;
(statearr_18088_20330[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (6))){
var inst_17917 = (state_18021[(8)]);
var inst_17990 = (state_18021[(7)]);
var inst_17993 = (state_18021[(11)]);
var inst_17990__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_17917) : topic_fn.call(null,inst_17917));
var inst_17992 = cljs.core.deref(mults);
var inst_17993__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_17992,inst_17990__$1);
var state_18021__$1 = (function (){var statearr_18092 = state_18021;
(statearr_18092[(7)] = inst_17990__$1);

(statearr_18092[(11)] = inst_17993__$1);

return statearr_18092;
})();
if(cljs.core.truth_(inst_17993__$1)){
var statearr_18093_20331 = state_18021__$1;
(statearr_18093_20331[(1)] = (19));

} else {
var statearr_18094_20332 = state_18021__$1;
(statearr_18094_20332[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (25))){
var inst_18003 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18096_20334 = state_18021__$1;
(statearr_18096_20334[(2)] = inst_18003);

(statearr_18096_20334[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (17))){
var inst_17962 = (state_18021[(10)]);
var inst_17972 = cljs.core.first(inst_17962);
var inst_17974 = cljs.core.async.muxch_STAR_(inst_17972);
var inst_17975 = cljs.core.async.close_BANG_(inst_17974);
var inst_17977 = cljs.core.next(inst_17962);
var inst_17936 = inst_17977;
var inst_17937 = null;
var inst_17938 = (0);
var inst_17939 = (0);
var state_18021__$1 = (function (){var statearr_18097 = state_18021;
(statearr_18097[(12)] = inst_17975);

(statearr_18097[(13)] = inst_17936);

(statearr_18097[(14)] = inst_17937);

(statearr_18097[(15)] = inst_17938);

(statearr_18097[(16)] = inst_17939);

return statearr_18097;
})();
var statearr_18098_20339 = state_18021__$1;
(statearr_18098_20339[(2)] = null);

(statearr_18098_20339[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (3))){
var inst_18011 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18021__$1,inst_18011);
} else {
if((state_val_18023 === (12))){
var inst_17985 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18099_20340 = state_18021__$1;
(statearr_18099_20340[(2)] = inst_17985);

(statearr_18099_20340[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (2))){
var state_18021__$1 = state_18021;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18021__$1,(4),ch);
} else {
if((state_val_18023 === (23))){
var state_18021__$1 = state_18021;
var statearr_18100_20342 = state_18021__$1;
(statearr_18100_20342[(2)] = null);

(statearr_18100_20342[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (19))){
var inst_17993 = (state_18021[(11)]);
var inst_17917 = (state_18021[(8)]);
var inst_17996 = cljs.core.async.muxch_STAR_(inst_17993);
var state_18021__$1 = state_18021;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18021__$1,(22),inst_17996,inst_17917);
} else {
if((state_val_18023 === (11))){
var inst_17936 = (state_18021[(13)]);
var inst_17962 = (state_18021[(10)]);
var inst_17962__$1 = cljs.core.seq(inst_17936);
var state_18021__$1 = (function (){var statearr_18105 = state_18021;
(statearr_18105[(10)] = inst_17962__$1);

return statearr_18105;
})();
if(inst_17962__$1){
var statearr_18106_20347 = state_18021__$1;
(statearr_18106_20347[(1)] = (13));

} else {
var statearr_18111_20348 = state_18021__$1;
(statearr_18111_20348[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (9))){
var inst_17987 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18119_20350 = state_18021__$1;
(statearr_18119_20350[(2)] = inst_17987);

(statearr_18119_20350[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (5))){
var inst_17933 = cljs.core.deref(mults);
var inst_17934 = cljs.core.vals(inst_17933);
var inst_17935 = cljs.core.seq(inst_17934);
var inst_17936 = inst_17935;
var inst_17937 = null;
var inst_17938 = (0);
var inst_17939 = (0);
var state_18021__$1 = (function (){var statearr_18125 = state_18021;
(statearr_18125[(13)] = inst_17936);

(statearr_18125[(14)] = inst_17937);

(statearr_18125[(15)] = inst_17938);

(statearr_18125[(16)] = inst_17939);

return statearr_18125;
})();
var statearr_18126_20353 = state_18021__$1;
(statearr_18126_20353[(2)] = null);

(statearr_18126_20353[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (14))){
var state_18021__$1 = state_18021;
var statearr_18131_20354 = state_18021__$1;
(statearr_18131_20354[(2)] = null);

(statearr_18131_20354[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (16))){
var inst_17962 = (state_18021[(10)]);
var inst_17967 = cljs.core.chunk_first(inst_17962);
var inst_17968 = cljs.core.chunk_rest(inst_17962);
var inst_17969 = cljs.core.count(inst_17967);
var inst_17936 = inst_17968;
var inst_17937 = inst_17967;
var inst_17938 = inst_17969;
var inst_17939 = (0);
var state_18021__$1 = (function (){var statearr_18133 = state_18021;
(statearr_18133[(13)] = inst_17936);

(statearr_18133[(14)] = inst_17937);

(statearr_18133[(15)] = inst_17938);

(statearr_18133[(16)] = inst_17939);

return statearr_18133;
})();
var statearr_18134_20360 = state_18021__$1;
(statearr_18134_20360[(2)] = null);

(statearr_18134_20360[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (10))){
var inst_17937 = (state_18021[(14)]);
var inst_17939 = (state_18021[(16)]);
var inst_17936 = (state_18021[(13)]);
var inst_17938 = (state_18021[(15)]);
var inst_17944 = cljs.core._nth(inst_17937,inst_17939);
var inst_17945 = cljs.core.async.muxch_STAR_(inst_17944);
var inst_17946 = cljs.core.async.close_BANG_(inst_17945);
var inst_17947 = (inst_17939 + (1));
var tmp18128 = inst_17936;
var tmp18129 = inst_17937;
var tmp18130 = inst_17938;
var inst_17936__$1 = tmp18128;
var inst_17937__$1 = tmp18129;
var inst_17938__$1 = tmp18130;
var inst_17939__$1 = inst_17947;
var state_18021__$1 = (function (){var statearr_18136 = state_18021;
(statearr_18136[(17)] = inst_17946);

(statearr_18136[(13)] = inst_17936__$1);

(statearr_18136[(14)] = inst_17937__$1);

(statearr_18136[(15)] = inst_17938__$1);

(statearr_18136[(16)] = inst_17939__$1);

return statearr_18136;
})();
var statearr_18138_20361 = state_18021__$1;
(statearr_18138_20361[(2)] = null);

(statearr_18138_20361[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (18))){
var inst_17980 = (state_18021[(2)]);
var state_18021__$1 = state_18021;
var statearr_18142_20363 = state_18021__$1;
(statearr_18142_20363[(2)] = inst_17980);

(statearr_18142_20363[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18023 === (8))){
var inst_17939 = (state_18021[(16)]);
var inst_17938 = (state_18021[(15)]);
var inst_17941 = (inst_17939 < inst_17938);
var inst_17942 = inst_17941;
var state_18021__$1 = state_18021;
if(cljs.core.truth_(inst_17942)){
var statearr_18145_20364 = state_18021__$1;
(statearr_18145_20364[(1)] = (10));

} else {
var statearr_18146_20368 = state_18021__$1;
(statearr_18146_20368[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_18153 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18153[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_18153[(1)] = (1));

return statearr_18153;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_18021){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_18021);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e18154){var ex__13575__auto__ = e18154;
var statearr_18155_20374 = state_18021;
(statearr_18155_20374[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_18021[(4)]))){
var statearr_18156_20375 = state_18021;
(statearr_18156_20375[(1)] = cljs.core.first((state_18021[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20376 = state_18021;
state_18021 = G__20376;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_18021){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_18021);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_18159 = f__15193__auto__();
(statearr_18159[(6)] = c__15191__auto___20293);

return statearr_18159;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__18161 = arguments.length;
switch (G__18161) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__18171 = arguments.length;
switch (G__18171) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__18180 = arguments.length;
switch (G__18180) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__15191__auto___20385 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_18257){
var state_val_18258 = (state_18257[(1)]);
if((state_val_18258 === (7))){
var state_18257__$1 = state_18257;
var statearr_18275_20386 = state_18257__$1;
(statearr_18275_20386[(2)] = null);

(statearr_18275_20386[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (1))){
var state_18257__$1 = state_18257;
var statearr_18276_20389 = state_18257__$1;
(statearr_18276_20389[(2)] = null);

(statearr_18276_20389[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (4))){
var inst_18206 = (state_18257[(7)]);
var inst_18204 = (state_18257[(8)]);
var inst_18208 = (inst_18206 < inst_18204);
var state_18257__$1 = state_18257;
if(cljs.core.truth_(inst_18208)){
var statearr_18278_20393 = state_18257__$1;
(statearr_18278_20393[(1)] = (6));

} else {
var statearr_18279_20394 = state_18257__$1;
(statearr_18279_20394[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (15))){
var inst_18241 = (state_18257[(9)]);
var inst_18246 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_18241);
var state_18257__$1 = state_18257;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18257__$1,(17),out,inst_18246);
} else {
if((state_val_18258 === (13))){
var inst_18241 = (state_18257[(9)]);
var inst_18241__$1 = (state_18257[(2)]);
var inst_18242 = cljs.core.some(cljs.core.nil_QMARK_,inst_18241__$1);
var state_18257__$1 = (function (){var statearr_18288 = state_18257;
(statearr_18288[(9)] = inst_18241__$1);

return statearr_18288;
})();
if(cljs.core.truth_(inst_18242)){
var statearr_18289_20397 = state_18257__$1;
(statearr_18289_20397[(1)] = (14));

} else {
var statearr_18290_20402 = state_18257__$1;
(statearr_18290_20402[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (6))){
var state_18257__$1 = state_18257;
var statearr_18291_20403 = state_18257__$1;
(statearr_18291_20403[(2)] = null);

(statearr_18291_20403[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (17))){
var inst_18248 = (state_18257[(2)]);
var state_18257__$1 = (function (){var statearr_18305 = state_18257;
(statearr_18305[(10)] = inst_18248);

return statearr_18305;
})();
var statearr_18306_20404 = state_18257__$1;
(statearr_18306_20404[(2)] = null);

(statearr_18306_20404[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (3))){
var inst_18253 = (state_18257[(2)]);
var state_18257__$1 = state_18257;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18257__$1,inst_18253);
} else {
if((state_val_18258 === (12))){
var _ = (function (){var statearr_18311 = state_18257;
(statearr_18311[(4)] = cljs.core.rest((state_18257[(4)])));

return statearr_18311;
})();
var state_18257__$1 = state_18257;
var ex18300 = (state_18257__$1[(2)]);
var statearr_18320_20405 = state_18257__$1;
(statearr_18320_20405[(5)] = ex18300);


if((ex18300 instanceof Object)){
var statearr_18342_20406 = state_18257__$1;
(statearr_18342_20406[(1)] = (11));

(statearr_18342_20406[(5)] = null);

} else {
throw ex18300;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (2))){
var inst_18203 = cljs.core.reset_BANG_(dctr,cnt);
var inst_18204 = cnt;
var inst_18206 = (0);
var state_18257__$1 = (function (){var statearr_18360 = state_18257;
(statearr_18360[(11)] = inst_18203);

(statearr_18360[(8)] = inst_18204);

(statearr_18360[(7)] = inst_18206);

return statearr_18360;
})();
var statearr_18361_20409 = state_18257__$1;
(statearr_18361_20409[(2)] = null);

(statearr_18361_20409[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (11))){
var inst_18217 = (state_18257[(2)]);
var inst_18218 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_18257__$1 = (function (){var statearr_18369 = state_18257;
(statearr_18369[(12)] = inst_18217);

return statearr_18369;
})();
var statearr_18370_20411 = state_18257__$1;
(statearr_18370_20411[(2)] = inst_18218);

(statearr_18370_20411[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (9))){
var inst_18206 = (state_18257[(7)]);
var _ = (function (){var statearr_18371 = state_18257;
(statearr_18371[(4)] = cljs.core.cons((12),(state_18257[(4)])));

return statearr_18371;
})();
var inst_18226 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_18206) : chs__$1.call(null,inst_18206));
var inst_18227 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_18206) : done.call(null,inst_18206));
var inst_18228 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_18226,inst_18227);
var ___$1 = (function (){var statearr_18375 = state_18257;
(statearr_18375[(4)] = cljs.core.rest((state_18257[(4)])));

return statearr_18375;
})();
var state_18257__$1 = state_18257;
var statearr_18377_20413 = state_18257__$1;
(statearr_18377_20413[(2)] = inst_18228);

(statearr_18377_20413[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (5))){
var inst_18238 = (state_18257[(2)]);
var state_18257__$1 = (function (){var statearr_18378 = state_18257;
(statearr_18378[(13)] = inst_18238);

return statearr_18378;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18257__$1,(13),dchan);
} else {
if((state_val_18258 === (14))){
var inst_18244 = cljs.core.async.close_BANG_(out);
var state_18257__$1 = state_18257;
var statearr_18388_20414 = state_18257__$1;
(statearr_18388_20414[(2)] = inst_18244);

(statearr_18388_20414[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (16))){
var inst_18251 = (state_18257[(2)]);
var state_18257__$1 = state_18257;
var statearr_18390_20415 = state_18257__$1;
(statearr_18390_20415[(2)] = inst_18251);

(statearr_18390_20415[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (10))){
var inst_18206 = (state_18257[(7)]);
var inst_18231 = (state_18257[(2)]);
var inst_18232 = (inst_18206 + (1));
var inst_18206__$1 = inst_18232;
var state_18257__$1 = (function (){var statearr_18395 = state_18257;
(statearr_18395[(14)] = inst_18231);

(statearr_18395[(7)] = inst_18206__$1);

return statearr_18395;
})();
var statearr_18396_20419 = state_18257__$1;
(statearr_18396_20419[(2)] = null);

(statearr_18396_20419[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18258 === (8))){
var inst_18236 = (state_18257[(2)]);
var state_18257__$1 = state_18257;
var statearr_18397_20422 = state_18257__$1;
(statearr_18397_20422[(2)] = inst_18236);

(statearr_18397_20422[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_18398 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18398[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_18398[(1)] = (1));

return statearr_18398;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_18257){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_18257);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e18402){var ex__13575__auto__ = e18402;
var statearr_18403_20424 = state_18257;
(statearr_18403_20424[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_18257[(4)]))){
var statearr_18405_20425 = state_18257;
(statearr_18405_20425[(1)] = cljs.core.first((state_18257[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20426 = state_18257;
state_18257 = G__20426;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_18257){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_18257);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_18411 = f__15193__auto__();
(statearr_18411[(6)] = c__15191__auto___20385);

return statearr_18411;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__18421 = arguments.length;
switch (G__18421) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20435 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_18464){
var state_val_18465 = (state_18464[(1)]);
if((state_val_18465 === (7))){
var inst_18440 = (state_18464[(7)]);
var inst_18442 = (state_18464[(8)]);
var inst_18440__$1 = (state_18464[(2)]);
var inst_18442__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18440__$1,(0),null);
var inst_18443 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18440__$1,(1),null);
var inst_18444 = (inst_18442__$1 == null);
var state_18464__$1 = (function (){var statearr_18466 = state_18464;
(statearr_18466[(7)] = inst_18440__$1);

(statearr_18466[(8)] = inst_18442__$1);

(statearr_18466[(9)] = inst_18443);

return statearr_18466;
})();
if(cljs.core.truth_(inst_18444)){
var statearr_18467_20437 = state_18464__$1;
(statearr_18467_20437[(1)] = (8));

} else {
var statearr_18468_20438 = state_18464__$1;
(statearr_18468_20438[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (1))){
var inst_18428 = cljs.core.vec(chs);
var inst_18429 = inst_18428;
var state_18464__$1 = (function (){var statearr_18469 = state_18464;
(statearr_18469[(10)] = inst_18429);

return statearr_18469;
})();
var statearr_18470_20441 = state_18464__$1;
(statearr_18470_20441[(2)] = null);

(statearr_18470_20441[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (4))){
var inst_18429 = (state_18464[(10)]);
var state_18464__$1 = state_18464;
return cljs.core.async.ioc_alts_BANG_(state_18464__$1,(7),inst_18429);
} else {
if((state_val_18465 === (6))){
var inst_18458 = (state_18464[(2)]);
var state_18464__$1 = state_18464;
var statearr_18473_20443 = state_18464__$1;
(statearr_18473_20443[(2)] = inst_18458);

(statearr_18473_20443[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (3))){
var inst_18460 = (state_18464[(2)]);
var state_18464__$1 = state_18464;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18464__$1,inst_18460);
} else {
if((state_val_18465 === (2))){
var inst_18429 = (state_18464[(10)]);
var inst_18431 = cljs.core.count(inst_18429);
var inst_18432 = (inst_18431 > (0));
var state_18464__$1 = state_18464;
if(cljs.core.truth_(inst_18432)){
var statearr_18479_20445 = state_18464__$1;
(statearr_18479_20445[(1)] = (4));

} else {
var statearr_18480_20446 = state_18464__$1;
(statearr_18480_20446[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (11))){
var inst_18429 = (state_18464[(10)]);
var inst_18451 = (state_18464[(2)]);
var tmp18475 = inst_18429;
var inst_18429__$1 = tmp18475;
var state_18464__$1 = (function (){var statearr_18485 = state_18464;
(statearr_18485[(11)] = inst_18451);

(statearr_18485[(10)] = inst_18429__$1);

return statearr_18485;
})();
var statearr_18486_20448 = state_18464__$1;
(statearr_18486_20448[(2)] = null);

(statearr_18486_20448[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (9))){
var inst_18442 = (state_18464[(8)]);
var state_18464__$1 = state_18464;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18464__$1,(11),out,inst_18442);
} else {
if((state_val_18465 === (5))){
var inst_18456 = cljs.core.async.close_BANG_(out);
var state_18464__$1 = state_18464;
var statearr_18487_20450 = state_18464__$1;
(statearr_18487_20450[(2)] = inst_18456);

(statearr_18487_20450[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (10))){
var inst_18454 = (state_18464[(2)]);
var state_18464__$1 = state_18464;
var statearr_18489_20451 = state_18464__$1;
(statearr_18489_20451[(2)] = inst_18454);

(statearr_18489_20451[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18465 === (8))){
var inst_18429 = (state_18464[(10)]);
var inst_18440 = (state_18464[(7)]);
var inst_18442 = (state_18464[(8)]);
var inst_18443 = (state_18464[(9)]);
var inst_18446 = (function (){var cs = inst_18429;
var vec__18434 = inst_18440;
var v = inst_18442;
var c = inst_18443;
return (function (p1__18416_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__18416_SHARP_);
});
})();
var inst_18447 = cljs.core.filterv(inst_18446,inst_18429);
var inst_18429__$1 = inst_18447;
var state_18464__$1 = (function (){var statearr_18500 = state_18464;
(statearr_18500[(10)] = inst_18429__$1);

return statearr_18500;
})();
var statearr_18501_20456 = state_18464__$1;
(statearr_18501_20456[(2)] = null);

(statearr_18501_20456[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_18503 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18503[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_18503[(1)] = (1));

return statearr_18503;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_18464){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_18464);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e18504){var ex__13575__auto__ = e18504;
var statearr_18505_20459 = state_18464;
(statearr_18505_20459[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_18464[(4)]))){
var statearr_18506_20460 = state_18464;
(statearr_18506_20460[(1)] = cljs.core.first((state_18464[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20461 = state_18464;
state_18464 = G__20461;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_18464){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_18464);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_18508 = f__15193__auto__();
(statearr_18508[(6)] = c__15191__auto___20435);

return statearr_18508;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__18513 = arguments.length;
switch (G__18513) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20464 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_18541){
var state_val_18542 = (state_18541[(1)]);
if((state_val_18542 === (7))){
var inst_18522 = (state_18541[(7)]);
var inst_18522__$1 = (state_18541[(2)]);
var inst_18523 = (inst_18522__$1 == null);
var inst_18524 = cljs.core.not(inst_18523);
var state_18541__$1 = (function (){var statearr_18547 = state_18541;
(statearr_18547[(7)] = inst_18522__$1);

return statearr_18547;
})();
if(inst_18524){
var statearr_18548_20465 = state_18541__$1;
(statearr_18548_20465[(1)] = (8));

} else {
var statearr_18549_20467 = state_18541__$1;
(statearr_18549_20467[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (1))){
var inst_18517 = (0);
var state_18541__$1 = (function (){var statearr_18551 = state_18541;
(statearr_18551[(8)] = inst_18517);

return statearr_18551;
})();
var statearr_18552_20468 = state_18541__$1;
(statearr_18552_20468[(2)] = null);

(statearr_18552_20468[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (4))){
var state_18541__$1 = state_18541;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18541__$1,(7),ch);
} else {
if((state_val_18542 === (6))){
var inst_18536 = (state_18541[(2)]);
var state_18541__$1 = state_18541;
var statearr_18554_20469 = state_18541__$1;
(statearr_18554_20469[(2)] = inst_18536);

(statearr_18554_20469[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (3))){
var inst_18538 = (state_18541[(2)]);
var inst_18539 = cljs.core.async.close_BANG_(out);
var state_18541__$1 = (function (){var statearr_18555 = state_18541;
(statearr_18555[(9)] = inst_18538);

return statearr_18555;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_18541__$1,inst_18539);
} else {
if((state_val_18542 === (2))){
var inst_18517 = (state_18541[(8)]);
var inst_18519 = (inst_18517 < n);
var state_18541__$1 = state_18541;
if(cljs.core.truth_(inst_18519)){
var statearr_18556_20472 = state_18541__$1;
(statearr_18556_20472[(1)] = (4));

} else {
var statearr_18557_20473 = state_18541__$1;
(statearr_18557_20473[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (11))){
var inst_18517 = (state_18541[(8)]);
var inst_18528 = (state_18541[(2)]);
var inst_18529 = (inst_18517 + (1));
var inst_18517__$1 = inst_18529;
var state_18541__$1 = (function (){var statearr_18558 = state_18541;
(statearr_18558[(10)] = inst_18528);

(statearr_18558[(8)] = inst_18517__$1);

return statearr_18558;
})();
var statearr_18565_20474 = state_18541__$1;
(statearr_18565_20474[(2)] = null);

(statearr_18565_20474[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (9))){
var state_18541__$1 = state_18541;
var statearr_18566_20477 = state_18541__$1;
(statearr_18566_20477[(2)] = null);

(statearr_18566_20477[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (5))){
var state_18541__$1 = state_18541;
var statearr_18567_20478 = state_18541__$1;
(statearr_18567_20478[(2)] = null);

(statearr_18567_20478[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (10))){
var inst_18533 = (state_18541[(2)]);
var state_18541__$1 = state_18541;
var statearr_18568_20480 = state_18541__$1;
(statearr_18568_20480[(2)] = inst_18533);

(statearr_18568_20480[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18542 === (8))){
var inst_18522 = (state_18541[(7)]);
var state_18541__$1 = state_18541;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18541__$1,(11),out,inst_18522);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_18571 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_18571[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_18571[(1)] = (1));

return statearr_18571;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_18541){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_18541);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e18572){var ex__13575__auto__ = e18572;
var statearr_18573_20484 = state_18541;
(statearr_18573_20484[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_18541[(4)]))){
var statearr_18574_20485 = state_18541;
(statearr_18574_20485[(1)] = cljs.core.first((state_18541[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20487 = state_18541;
state_18541 = G__20487;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_18541){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_18541);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_18575 = f__15193__auto__();
(statearr_18575[(6)] = c__15191__auto___20464);

return statearr_18575;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18586 = (function (f,ch,meta18582,_,fn1,meta18587){
this.f = f;
this.ch = ch;
this.meta18582 = meta18582;
this._ = _;
this.fn1 = fn1;
this.meta18587 = meta18587;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18588,meta18587__$1){
var self__ = this;
var _18588__$1 = this;
return (new cljs.core.async.t_cljs$core$async18586(self__.f,self__.ch,self__.meta18582,self__._,self__.fn1,meta18587__$1));
}));

(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18588){
var self__ = this;
var _18588__$1 = this;
return self__.meta18587;
}));

(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async18586.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__18576_SHARP_){
var G__18611 = (((p1__18576_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__18576_SHARP_) : self__.f.call(null,p1__18576_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__18611) : f1.call(null,G__18611));
});
}));

(cljs.core.async.t_cljs$core$async18586.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18582","meta18582",2108145021,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async18581","cljs.core.async/t_cljs$core$async18581",-1293407862,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta18587","meta18587",-726639560,null)], null);
}));

(cljs.core.async.t_cljs$core$async18586.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18586.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18586");

(cljs.core.async.t_cljs$core$async18586.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async18586");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18586.
 */
cljs.core.async.__GT_t_cljs$core$async18586 = (function cljs$core$async$__GT_t_cljs$core$async18586(f,ch,meta18582,_,fn1,meta18587){
return (new cljs.core.async.t_cljs$core$async18586(f,ch,meta18582,_,fn1,meta18587));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18581 = (function (f,ch,meta18582){
this.f = f;
this.ch = ch;
this.meta18582 = meta18582;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18583,meta18582__$1){
var self__ = this;
var _18583__$1 = this;
return (new cljs.core.async.t_cljs$core$async18581(self__.f,self__.ch,meta18582__$1));
}));

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18583){
var self__ = this;
var _18583__$1 = this;
return self__.meta18582;
}));

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async18586(self__.f,self__.ch,self__.meta18582,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5023__auto__ = ret;
if(cljs.core.truth_(and__5023__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5023__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__18637 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__18637) : self__.f.call(null,G__18637));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18581.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async18581.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18582","meta18582",2108145021,null)], null);
}));

(cljs.core.async.t_cljs$core$async18581.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18581.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18581");

(cljs.core.async.t_cljs$core$async18581.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async18581");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18581.
 */
cljs.core.async.__GT_t_cljs$core$async18581 = (function cljs$core$async$__GT_t_cljs$core$async18581(f,ch,meta18582){
return (new cljs.core.async.t_cljs$core$async18581(f,ch,meta18582));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async18581(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18662 = (function (f,ch,meta18663){
this.f = f;
this.ch = ch;
this.meta18663 = meta18663;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18664,meta18663__$1){
var self__ = this;
var _18664__$1 = this;
return (new cljs.core.async.t_cljs$core$async18662(self__.f,self__.ch,meta18663__$1));
}));

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18664){
var self__ = this;
var _18664__$1 = this;
return self__.meta18663;
}));

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18662.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async18662.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18663","meta18663",2127873605,null)], null);
}));

(cljs.core.async.t_cljs$core$async18662.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18662.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18662");

(cljs.core.async.t_cljs$core$async18662.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async18662");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18662.
 */
cljs.core.async.__GT_t_cljs$core$async18662 = (function cljs$core$async$__GT_t_cljs$core$async18662(f,ch,meta18663){
return (new cljs.core.async.t_cljs$core$async18662(f,ch,meta18663));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async18662(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18710 = (function (p,ch,meta18711){
this.p = p;
this.ch = ch;
this.meta18711 = meta18711;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18712,meta18711__$1){
var self__ = this;
var _18712__$1 = this;
return (new cljs.core.async.t_cljs$core$async18710(self__.p,self__.ch,meta18711__$1));
}));

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18712){
var self__ = this;
var _18712__$1 = this;
return self__.meta18711;
}));

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18710.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async18710.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta18711","meta18711",-947406565,null)], null);
}));

(cljs.core.async.t_cljs$core$async18710.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18710.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18710");

(cljs.core.async.t_cljs$core$async18710.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"cljs.core.async/t_cljs$core$async18710");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18710.
 */
cljs.core.async.__GT_t_cljs$core$async18710 = (function cljs$core$async$__GT_t_cljs$core$async18710(p,ch,meta18711){
return (new cljs.core.async.t_cljs$core$async18710(p,ch,meta18711));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async18710(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__18870 = arguments.length;
switch (G__18870) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20516 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_18898){
var state_val_18899 = (state_18898[(1)]);
if((state_val_18899 === (7))){
var inst_18893 = (state_18898[(2)]);
var state_18898__$1 = state_18898;
var statearr_18906_20517 = state_18898__$1;
(statearr_18906_20517[(2)] = inst_18893);

(statearr_18906_20517[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (1))){
var state_18898__$1 = state_18898;
var statearr_18907_20521 = state_18898__$1;
(statearr_18907_20521[(2)] = null);

(statearr_18907_20521[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (4))){
var inst_18878 = (state_18898[(7)]);
var inst_18878__$1 = (state_18898[(2)]);
var inst_18880 = (inst_18878__$1 == null);
var state_18898__$1 = (function (){var statearr_18909 = state_18898;
(statearr_18909[(7)] = inst_18878__$1);

return statearr_18909;
})();
if(cljs.core.truth_(inst_18880)){
var statearr_18910_20524 = state_18898__$1;
(statearr_18910_20524[(1)] = (5));

} else {
var statearr_18911_20525 = state_18898__$1;
(statearr_18911_20525[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (6))){
var inst_18878 = (state_18898[(7)]);
var inst_18884 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_18878) : p.call(null,inst_18878));
var state_18898__$1 = state_18898;
if(cljs.core.truth_(inst_18884)){
var statearr_18915_20526 = state_18898__$1;
(statearr_18915_20526[(1)] = (8));

} else {
var statearr_18916_20527 = state_18898__$1;
(statearr_18916_20527[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (3))){
var inst_18895 = (state_18898[(2)]);
var state_18898__$1 = state_18898;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18898__$1,inst_18895);
} else {
if((state_val_18899 === (2))){
var state_18898__$1 = state_18898;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18898__$1,(4),ch);
} else {
if((state_val_18899 === (11))){
var inst_18887 = (state_18898[(2)]);
var state_18898__$1 = state_18898;
var statearr_18919_20530 = state_18898__$1;
(statearr_18919_20530[(2)] = inst_18887);

(statearr_18919_20530[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (9))){
var state_18898__$1 = state_18898;
var statearr_18920_20531 = state_18898__$1;
(statearr_18920_20531[(2)] = null);

(statearr_18920_20531[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (5))){
var inst_18882 = cljs.core.async.close_BANG_(out);
var state_18898__$1 = state_18898;
var statearr_18921_20532 = state_18898__$1;
(statearr_18921_20532[(2)] = inst_18882);

(statearr_18921_20532[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (10))){
var inst_18890 = (state_18898[(2)]);
var state_18898__$1 = (function (){var statearr_18923 = state_18898;
(statearr_18923[(8)] = inst_18890);

return statearr_18923;
})();
var statearr_18924_20535 = state_18898__$1;
(statearr_18924_20535[(2)] = null);

(statearr_18924_20535[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18899 === (8))){
var inst_18878 = (state_18898[(7)]);
var state_18898__$1 = state_18898;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18898__$1,(11),out,inst_18878);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_18933 = [null,null,null,null,null,null,null,null,null];
(statearr_18933[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_18933[(1)] = (1));

return statearr_18933;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_18898){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_18898);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e18935){var ex__13575__auto__ = e18935;
var statearr_18936_20536 = state_18898;
(statearr_18936_20536[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_18898[(4)]))){
var statearr_18938_20537 = state_18898;
(statearr_18938_20537[(1)] = cljs.core.first((state_18898[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20539 = state_18898;
state_18898 = G__20539;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_18898){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_18898);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_18939 = f__15193__auto__();
(statearr_18939[(6)] = c__15191__auto___20516);

return statearr_18939;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__18945 = arguments.length;
switch (G__18945) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__15191__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_19077){
var state_val_19078 = (state_19077[(1)]);
if((state_val_19078 === (7))){
var inst_19046 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
var statearr_19086_20545 = state_19077__$1;
(statearr_19086_20545[(2)] = inst_19046);

(statearr_19086_20545[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (20))){
var inst_19007 = (state_19077[(7)]);
var inst_19027 = (state_19077[(2)]);
var inst_19028 = cljs.core.next(inst_19007);
var inst_18973 = inst_19028;
var inst_18974 = null;
var inst_18975 = (0);
var inst_18976 = (0);
var state_19077__$1 = (function (){var statearr_19089 = state_19077;
(statearr_19089[(8)] = inst_19027);

(statearr_19089[(9)] = inst_18973);

(statearr_19089[(10)] = inst_18974);

(statearr_19089[(11)] = inst_18975);

(statearr_19089[(12)] = inst_18976);

return statearr_19089;
})();
var statearr_19096_20548 = state_19077__$1;
(statearr_19096_20548[(2)] = null);

(statearr_19096_20548[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (1))){
var state_19077__$1 = state_19077;
var statearr_19097_20549 = state_19077__$1;
(statearr_19097_20549[(2)] = null);

(statearr_19097_20549[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (4))){
var inst_18962 = (state_19077[(13)]);
var inst_18962__$1 = (state_19077[(2)]);
var inst_18963 = (inst_18962__$1 == null);
var state_19077__$1 = (function (){var statearr_19098 = state_19077;
(statearr_19098[(13)] = inst_18962__$1);

return statearr_19098;
})();
if(cljs.core.truth_(inst_18963)){
var statearr_19099_20550 = state_19077__$1;
(statearr_19099_20550[(1)] = (5));

} else {
var statearr_19100_20551 = state_19077__$1;
(statearr_19100_20551[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (15))){
var state_19077__$1 = state_19077;
var statearr_19104_20552 = state_19077__$1;
(statearr_19104_20552[(2)] = null);

(statearr_19104_20552[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (21))){
var state_19077__$1 = state_19077;
var statearr_19106_20557 = state_19077__$1;
(statearr_19106_20557[(2)] = null);

(statearr_19106_20557[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (13))){
var inst_18976 = (state_19077[(12)]);
var inst_18973 = (state_19077[(9)]);
var inst_18974 = (state_19077[(10)]);
var inst_18975 = (state_19077[(11)]);
var inst_18995 = (state_19077[(2)]);
var inst_19000 = (inst_18976 + (1));
var tmp19101 = inst_18974;
var tmp19102 = inst_18975;
var tmp19103 = inst_18973;
var inst_18973__$1 = tmp19103;
var inst_18974__$1 = tmp19101;
var inst_18975__$1 = tmp19102;
var inst_18976__$1 = inst_19000;
var state_19077__$1 = (function (){var statearr_19107 = state_19077;
(statearr_19107[(14)] = inst_18995);

(statearr_19107[(9)] = inst_18973__$1);

(statearr_19107[(10)] = inst_18974__$1);

(statearr_19107[(11)] = inst_18975__$1);

(statearr_19107[(12)] = inst_18976__$1);

return statearr_19107;
})();
var statearr_19108_20561 = state_19077__$1;
(statearr_19108_20561[(2)] = null);

(statearr_19108_20561[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (22))){
var state_19077__$1 = state_19077;
var statearr_19112_20562 = state_19077__$1;
(statearr_19112_20562[(2)] = null);

(statearr_19112_20562[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (6))){
var inst_18962 = (state_19077[(13)]);
var inst_18971 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_18962) : f.call(null,inst_18962));
var inst_18972 = cljs.core.seq(inst_18971);
var inst_18973 = inst_18972;
var inst_18974 = null;
var inst_18975 = (0);
var inst_18976 = (0);
var state_19077__$1 = (function (){var statearr_19126 = state_19077;
(statearr_19126[(9)] = inst_18973);

(statearr_19126[(10)] = inst_18974);

(statearr_19126[(11)] = inst_18975);

(statearr_19126[(12)] = inst_18976);

return statearr_19126;
})();
var statearr_19138_20564 = state_19077__$1;
(statearr_19138_20564[(2)] = null);

(statearr_19138_20564[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (17))){
var inst_19007 = (state_19077[(7)]);
var inst_19011 = cljs.core.chunk_first(inst_19007);
var inst_19013 = cljs.core.chunk_rest(inst_19007);
var inst_19014 = cljs.core.count(inst_19011);
var inst_18973 = inst_19013;
var inst_18974 = inst_19011;
var inst_18975 = inst_19014;
var inst_18976 = (0);
var state_19077__$1 = (function (){var statearr_19140 = state_19077;
(statearr_19140[(9)] = inst_18973);

(statearr_19140[(10)] = inst_18974);

(statearr_19140[(11)] = inst_18975);

(statearr_19140[(12)] = inst_18976);

return statearr_19140;
})();
var statearr_19141_20566 = state_19077__$1;
(statearr_19141_20566[(2)] = null);

(statearr_19141_20566[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (3))){
var inst_19048 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19077__$1,inst_19048);
} else {
if((state_val_19078 === (12))){
var inst_19036 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
var statearr_19156_20570 = state_19077__$1;
(statearr_19156_20570[(2)] = inst_19036);

(statearr_19156_20570[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (2))){
var state_19077__$1 = state_19077;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19077__$1,(4),in$);
} else {
if((state_val_19078 === (23))){
var inst_19044 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
var statearr_19187_20572 = state_19077__$1;
(statearr_19187_20572[(2)] = inst_19044);

(statearr_19187_20572[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (19))){
var inst_19031 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
var statearr_19202_20573 = state_19077__$1;
(statearr_19202_20573[(2)] = inst_19031);

(statearr_19202_20573[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (11))){
var inst_18973 = (state_19077[(9)]);
var inst_19007 = (state_19077[(7)]);
var inst_19007__$1 = cljs.core.seq(inst_18973);
var state_19077__$1 = (function (){var statearr_19208 = state_19077;
(statearr_19208[(7)] = inst_19007__$1);

return statearr_19208;
})();
if(inst_19007__$1){
var statearr_19209_20578 = state_19077__$1;
(statearr_19209_20578[(1)] = (14));

} else {
var statearr_19216_20581 = state_19077__$1;
(statearr_19216_20581[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (9))){
var inst_19038 = (state_19077[(2)]);
var inst_19039 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_19077__$1 = (function (){var statearr_19219 = state_19077;
(statearr_19219[(15)] = inst_19038);

return statearr_19219;
})();
if(cljs.core.truth_(inst_19039)){
var statearr_19222_20586 = state_19077__$1;
(statearr_19222_20586[(1)] = (21));

} else {
var statearr_19224_20587 = state_19077__$1;
(statearr_19224_20587[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (5))){
var inst_18965 = cljs.core.async.close_BANG_(out);
var state_19077__$1 = state_19077;
var statearr_19226_20602 = state_19077__$1;
(statearr_19226_20602[(2)] = inst_18965);

(statearr_19226_20602[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (14))){
var inst_19007 = (state_19077[(7)]);
var inst_19009 = cljs.core.chunked_seq_QMARK_(inst_19007);
var state_19077__$1 = state_19077;
if(inst_19009){
var statearr_19227_20603 = state_19077__$1;
(statearr_19227_20603[(1)] = (17));

} else {
var statearr_19228_20605 = state_19077__$1;
(statearr_19228_20605[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (16))){
var inst_19034 = (state_19077[(2)]);
var state_19077__$1 = state_19077;
var statearr_19231_20607 = state_19077__$1;
(statearr_19231_20607[(2)] = inst_19034);

(statearr_19231_20607[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19078 === (10))){
var inst_18974 = (state_19077[(10)]);
var inst_18976 = (state_19077[(12)]);
var inst_18992 = cljs.core._nth(inst_18974,inst_18976);
var state_19077__$1 = state_19077;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19077__$1,(13),out,inst_18992);
} else {
if((state_val_19078 === (18))){
var inst_19007 = (state_19077[(7)]);
var inst_19021 = cljs.core.first(inst_19007);
var state_19077__$1 = state_19077;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19077__$1,(20),out,inst_19021);
} else {
if((state_val_19078 === (8))){
var inst_18976 = (state_19077[(12)]);
var inst_18975 = (state_19077[(11)]);
var inst_18978 = (inst_18976 < inst_18975);
var inst_18979 = inst_18978;
var state_19077__$1 = state_19077;
if(cljs.core.truth_(inst_18979)){
var statearr_19239_20608 = state_19077__$1;
(statearr_19239_20608[(1)] = (10));

} else {
var statearr_19240_20609 = state_19077__$1;
(statearr_19240_20609[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____0 = (function (){
var statearr_19245 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19245[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__);

(statearr_19245[(1)] = (1));

return statearr_19245;
});
var cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____1 = (function (state_19077){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_19077);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e19246){var ex__13575__auto__ = e19246;
var statearr_19250_20612 = state_19077;
(statearr_19250_20612[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_19077[(4)]))){
var statearr_19251_20613 = state_19077;
(statearr_19251_20613[(1)] = cljs.core.first((state_19077[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20614 = state_19077;
state_19077 = G__20614;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__ = function(state_19077){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____1.call(this,state_19077);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__13572__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_19256 = f__15193__auto__();
(statearr_19256[(6)] = c__15191__auto__);

return statearr_19256;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));

return c__15191__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__19263 = arguments.length;
switch (G__19263) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__19283 = arguments.length;
switch (G__19283) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__19292 = arguments.length;
switch (G__19292) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20625 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_19327){
var state_val_19328 = (state_19327[(1)]);
if((state_val_19328 === (7))){
var inst_19322 = (state_19327[(2)]);
var state_19327__$1 = state_19327;
var statearr_19331_20626 = state_19327__$1;
(statearr_19331_20626[(2)] = inst_19322);

(statearr_19331_20626[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (1))){
var inst_19299 = null;
var state_19327__$1 = (function (){var statearr_19333 = state_19327;
(statearr_19333[(7)] = inst_19299);

return statearr_19333;
})();
var statearr_19337_20627 = state_19327__$1;
(statearr_19337_20627[(2)] = null);

(statearr_19337_20627[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (4))){
var inst_19307 = (state_19327[(8)]);
var inst_19307__$1 = (state_19327[(2)]);
var inst_19308 = (inst_19307__$1 == null);
var inst_19309 = cljs.core.not(inst_19308);
var state_19327__$1 = (function (){var statearr_19338 = state_19327;
(statearr_19338[(8)] = inst_19307__$1);

return statearr_19338;
})();
if(inst_19309){
var statearr_19339_20630 = state_19327__$1;
(statearr_19339_20630[(1)] = (5));

} else {
var statearr_19340_20631 = state_19327__$1;
(statearr_19340_20631[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (6))){
var state_19327__$1 = state_19327;
var statearr_19341_20632 = state_19327__$1;
(statearr_19341_20632[(2)] = null);

(statearr_19341_20632[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (3))){
var inst_19324 = (state_19327[(2)]);
var inst_19325 = cljs.core.async.close_BANG_(out);
var state_19327__$1 = (function (){var statearr_19344 = state_19327;
(statearr_19344[(9)] = inst_19324);

return statearr_19344;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_19327__$1,inst_19325);
} else {
if((state_val_19328 === (2))){
var state_19327__$1 = state_19327;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19327__$1,(4),ch);
} else {
if((state_val_19328 === (11))){
var inst_19307 = (state_19327[(8)]);
var inst_19316 = (state_19327[(2)]);
var inst_19299 = inst_19307;
var state_19327__$1 = (function (){var statearr_19345 = state_19327;
(statearr_19345[(10)] = inst_19316);

(statearr_19345[(7)] = inst_19299);

return statearr_19345;
})();
var statearr_19346_20635 = state_19327__$1;
(statearr_19346_20635[(2)] = null);

(statearr_19346_20635[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (9))){
var inst_19307 = (state_19327[(8)]);
var state_19327__$1 = state_19327;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19327__$1,(11),out,inst_19307);
} else {
if((state_val_19328 === (5))){
var inst_19307 = (state_19327[(8)]);
var inst_19299 = (state_19327[(7)]);
var inst_19311 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19307,inst_19299);
var state_19327__$1 = state_19327;
if(inst_19311){
var statearr_19351_20644 = state_19327__$1;
(statearr_19351_20644[(1)] = (8));

} else {
var statearr_19352_20645 = state_19327__$1;
(statearr_19352_20645[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (10))){
var inst_19319 = (state_19327[(2)]);
var state_19327__$1 = state_19327;
var statearr_19353_20646 = state_19327__$1;
(statearr_19353_20646[(2)] = inst_19319);

(statearr_19353_20646[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19328 === (8))){
var inst_19299 = (state_19327[(7)]);
var tmp19350 = inst_19299;
var inst_19299__$1 = tmp19350;
var state_19327__$1 = (function (){var statearr_19359 = state_19327;
(statearr_19359[(7)] = inst_19299__$1);

return statearr_19359;
})();
var statearr_19363_20652 = state_19327__$1;
(statearr_19363_20652[(2)] = null);

(statearr_19363_20652[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_19365 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_19365[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_19365[(1)] = (1));

return statearr_19365;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_19327){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_19327);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e19366){var ex__13575__auto__ = e19366;
var statearr_19369_20653 = state_19327;
(statearr_19369_20653[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_19327[(4)]))){
var statearr_19370_20655 = state_19327;
(statearr_19370_20655[(1)] = cljs.core.first((state_19327[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20657 = state_19327;
state_19327 = G__20657;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_19327){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_19327);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_19378 = f__15193__auto__();
(statearr_19378[(6)] = c__15191__auto___20625);

return statearr_19378;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__19387 = arguments.length;
switch (G__19387) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20665 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_19448){
var state_val_19449 = (state_19448[(1)]);
if((state_val_19449 === (7))){
var inst_19443 = (state_19448[(2)]);
var state_19448__$1 = state_19448;
var statearr_19451_20667 = state_19448__$1;
(statearr_19451_20667[(2)] = inst_19443);

(statearr_19451_20667[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (1))){
var inst_19397 = (new Array(n));
var inst_19399 = inst_19397;
var inst_19402 = (0);
var state_19448__$1 = (function (){var statearr_19452 = state_19448;
(statearr_19452[(7)] = inst_19399);

(statearr_19452[(8)] = inst_19402);

return statearr_19452;
})();
var statearr_19453_20675 = state_19448__$1;
(statearr_19453_20675[(2)] = null);

(statearr_19453_20675[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (4))){
var inst_19415 = (state_19448[(9)]);
var inst_19415__$1 = (state_19448[(2)]);
var inst_19416 = (inst_19415__$1 == null);
var inst_19417 = cljs.core.not(inst_19416);
var state_19448__$1 = (function (){var statearr_19454 = state_19448;
(statearr_19454[(9)] = inst_19415__$1);

return statearr_19454;
})();
if(inst_19417){
var statearr_19456_20685 = state_19448__$1;
(statearr_19456_20685[(1)] = (5));

} else {
var statearr_19457_20686 = state_19448__$1;
(statearr_19457_20686[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (15))){
var inst_19437 = (state_19448[(2)]);
var state_19448__$1 = state_19448;
var statearr_19461_20687 = state_19448__$1;
(statearr_19461_20687[(2)] = inst_19437);

(statearr_19461_20687[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (13))){
var state_19448__$1 = state_19448;
var statearr_19462_20692 = state_19448__$1;
(statearr_19462_20692[(2)] = null);

(statearr_19462_20692[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (6))){
var inst_19402 = (state_19448[(8)]);
var inst_19433 = (inst_19402 > (0));
var state_19448__$1 = state_19448;
if(cljs.core.truth_(inst_19433)){
var statearr_19465_20695 = state_19448__$1;
(statearr_19465_20695[(1)] = (12));

} else {
var statearr_19466_20696 = state_19448__$1;
(statearr_19466_20696[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (3))){
var inst_19446 = (state_19448[(2)]);
var state_19448__$1 = state_19448;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19448__$1,inst_19446);
} else {
if((state_val_19449 === (12))){
var inst_19399 = (state_19448[(7)]);
var inst_19435 = cljs.core.vec(inst_19399);
var state_19448__$1 = state_19448;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19448__$1,(15),out,inst_19435);
} else {
if((state_val_19449 === (2))){
var state_19448__$1 = state_19448;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19448__$1,(4),ch);
} else {
if((state_val_19449 === (11))){
var inst_19427 = (state_19448[(2)]);
var inst_19428 = (new Array(n));
var inst_19399 = inst_19428;
var inst_19402 = (0);
var state_19448__$1 = (function (){var statearr_19479 = state_19448;
(statearr_19479[(10)] = inst_19427);

(statearr_19479[(7)] = inst_19399);

(statearr_19479[(8)] = inst_19402);

return statearr_19479;
})();
var statearr_19481_20703 = state_19448__$1;
(statearr_19481_20703[(2)] = null);

(statearr_19481_20703[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (9))){
var inst_19399 = (state_19448[(7)]);
var inst_19425 = cljs.core.vec(inst_19399);
var state_19448__$1 = state_19448;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19448__$1,(11),out,inst_19425);
} else {
if((state_val_19449 === (5))){
var inst_19399 = (state_19448[(7)]);
var inst_19402 = (state_19448[(8)]);
var inst_19415 = (state_19448[(9)]);
var inst_19420 = (state_19448[(11)]);
var inst_19419 = (inst_19399[inst_19402] = inst_19415);
var inst_19420__$1 = (inst_19402 + (1));
var inst_19421 = (inst_19420__$1 < n);
var state_19448__$1 = (function (){var statearr_19483 = state_19448;
(statearr_19483[(12)] = inst_19419);

(statearr_19483[(11)] = inst_19420__$1);

return statearr_19483;
})();
if(cljs.core.truth_(inst_19421)){
var statearr_19484_20708 = state_19448__$1;
(statearr_19484_20708[(1)] = (8));

} else {
var statearr_19485_20709 = state_19448__$1;
(statearr_19485_20709[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (14))){
var inst_19440 = (state_19448[(2)]);
var inst_19441 = cljs.core.async.close_BANG_(out);
var state_19448__$1 = (function (){var statearr_19487 = state_19448;
(statearr_19487[(13)] = inst_19440);

return statearr_19487;
})();
var statearr_19488_20710 = state_19448__$1;
(statearr_19488_20710[(2)] = inst_19441);

(statearr_19488_20710[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (10))){
var inst_19431 = (state_19448[(2)]);
var state_19448__$1 = state_19448;
var statearr_19495_20711 = state_19448__$1;
(statearr_19495_20711[(2)] = inst_19431);

(statearr_19495_20711[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19449 === (8))){
var inst_19399 = (state_19448[(7)]);
var inst_19420 = (state_19448[(11)]);
var tmp19486 = inst_19399;
var inst_19399__$1 = tmp19486;
var inst_19402 = inst_19420;
var state_19448__$1 = (function (){var statearr_19496 = state_19448;
(statearr_19496[(7)] = inst_19399__$1);

(statearr_19496[(8)] = inst_19402);

return statearr_19496;
})();
var statearr_19497_20713 = state_19448__$1;
(statearr_19497_20713[(2)] = null);

(statearr_19497_20713[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_19503 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19503[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_19503[(1)] = (1));

return statearr_19503;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_19448){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_19448);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e19504){var ex__13575__auto__ = e19504;
var statearr_19505_20715 = state_19448;
(statearr_19505_20715[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_19448[(4)]))){
var statearr_19512_20716 = state_19448;
(statearr_19512_20716[(1)] = cljs.core.first((state_19448[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20718 = state_19448;
state_19448 = G__20718;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_19448){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_19448);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_19519 = f__15193__auto__();
(statearr_19519[(6)] = c__15191__auto___20665);

return statearr_19519;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__19521 = arguments.length;
switch (G__19521) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__15191__auto___20721 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__15193__auto__ = (function (){var switch__13571__auto__ = (function (state_19585){
var state_val_19586 = (state_19585[(1)]);
if((state_val_19586 === (7))){
var inst_19580 = (state_19585[(2)]);
var state_19585__$1 = state_19585;
var statearr_19587_20723 = state_19585__$1;
(statearr_19587_20723[(2)] = inst_19580);

(statearr_19587_20723[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (1))){
var inst_19530 = [];
var inst_19532 = inst_19530;
var inst_19533 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_19585__$1 = (function (){var statearr_19588 = state_19585;
(statearr_19588[(7)] = inst_19532);

(statearr_19588[(8)] = inst_19533);

return statearr_19588;
})();
var statearr_19589_20726 = state_19585__$1;
(statearr_19589_20726[(2)] = null);

(statearr_19589_20726[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (4))){
var inst_19536 = (state_19585[(9)]);
var inst_19536__$1 = (state_19585[(2)]);
var inst_19538 = (inst_19536__$1 == null);
var inst_19539 = cljs.core.not(inst_19538);
var state_19585__$1 = (function (){var statearr_19593 = state_19585;
(statearr_19593[(9)] = inst_19536__$1);

return statearr_19593;
})();
if(inst_19539){
var statearr_19594_20728 = state_19585__$1;
(statearr_19594_20728[(1)] = (5));

} else {
var statearr_19595_20730 = state_19585__$1;
(statearr_19595_20730[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (15))){
var inst_19532 = (state_19585[(7)]);
var inst_19572 = cljs.core.vec(inst_19532);
var state_19585__$1 = state_19585;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19585__$1,(18),out,inst_19572);
} else {
if((state_val_19586 === (13))){
var inst_19567 = (state_19585[(2)]);
var state_19585__$1 = state_19585;
var statearr_19597_20732 = state_19585__$1;
(statearr_19597_20732[(2)] = inst_19567);

(statearr_19597_20732[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (6))){
var inst_19532 = (state_19585[(7)]);
var inst_19569 = inst_19532.length;
var inst_19570 = (inst_19569 > (0));
var state_19585__$1 = state_19585;
if(cljs.core.truth_(inst_19570)){
var statearr_19600_20733 = state_19585__$1;
(statearr_19600_20733[(1)] = (15));

} else {
var statearr_19602_20734 = state_19585__$1;
(statearr_19602_20734[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (17))){
var inst_19577 = (state_19585[(2)]);
var inst_19578 = cljs.core.async.close_BANG_(out);
var state_19585__$1 = (function (){var statearr_19609 = state_19585;
(statearr_19609[(10)] = inst_19577);

return statearr_19609;
})();
var statearr_19610_20735 = state_19585__$1;
(statearr_19610_20735[(2)] = inst_19578);

(statearr_19610_20735[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (3))){
var inst_19582 = (state_19585[(2)]);
var state_19585__$1 = state_19585;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19585__$1,inst_19582);
} else {
if((state_val_19586 === (12))){
var inst_19532 = (state_19585[(7)]);
var inst_19556 = cljs.core.vec(inst_19532);
var state_19585__$1 = state_19585;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19585__$1,(14),out,inst_19556);
} else {
if((state_val_19586 === (2))){
var state_19585__$1 = state_19585;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19585__$1,(4),ch);
} else {
if((state_val_19586 === (11))){
var inst_19532 = (state_19585[(7)]);
var inst_19536 = (state_19585[(9)]);
var inst_19543 = (state_19585[(11)]);
var inst_19551 = inst_19532.push(inst_19536);
var tmp19611 = inst_19532;
var inst_19532__$1 = tmp19611;
var inst_19533 = inst_19543;
var state_19585__$1 = (function (){var statearr_19616 = state_19585;
(statearr_19616[(12)] = inst_19551);

(statearr_19616[(7)] = inst_19532__$1);

(statearr_19616[(8)] = inst_19533);

return statearr_19616;
})();
var statearr_19617_20736 = state_19585__$1;
(statearr_19617_20736[(2)] = null);

(statearr_19617_20736[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (9))){
var inst_19533 = (state_19585[(8)]);
var inst_19547 = cljs.core.keyword_identical_QMARK_(inst_19533,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_19585__$1 = state_19585;
var statearr_19621_20741 = state_19585__$1;
(statearr_19621_20741[(2)] = inst_19547);

(statearr_19621_20741[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (5))){
var inst_19536 = (state_19585[(9)]);
var inst_19543 = (state_19585[(11)]);
var inst_19533 = (state_19585[(8)]);
var inst_19544 = (state_19585[(13)]);
var inst_19543__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_19536) : f.call(null,inst_19536));
var inst_19544__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19543__$1,inst_19533);
var state_19585__$1 = (function (){var statearr_19625 = state_19585;
(statearr_19625[(11)] = inst_19543__$1);

(statearr_19625[(13)] = inst_19544__$1);

return statearr_19625;
})();
if(inst_19544__$1){
var statearr_19626_20749 = state_19585__$1;
(statearr_19626_20749[(1)] = (8));

} else {
var statearr_19627_20750 = state_19585__$1;
(statearr_19627_20750[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (14))){
var inst_19536 = (state_19585[(9)]);
var inst_19543 = (state_19585[(11)]);
var inst_19558 = (state_19585[(2)]);
var inst_19562 = [];
var inst_19563 = inst_19562.push(inst_19536);
var inst_19532 = inst_19562;
var inst_19533 = inst_19543;
var state_19585__$1 = (function (){var statearr_19628 = state_19585;
(statearr_19628[(14)] = inst_19558);

(statearr_19628[(15)] = inst_19563);

(statearr_19628[(7)] = inst_19532);

(statearr_19628[(8)] = inst_19533);

return statearr_19628;
})();
var statearr_19632_20751 = state_19585__$1;
(statearr_19632_20751[(2)] = null);

(statearr_19632_20751[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (16))){
var state_19585__$1 = state_19585;
var statearr_19634_20752 = state_19585__$1;
(statearr_19634_20752[(2)] = null);

(statearr_19634_20752[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (10))){
var inst_19549 = (state_19585[(2)]);
var state_19585__$1 = state_19585;
if(cljs.core.truth_(inst_19549)){
var statearr_19635_20753 = state_19585__$1;
(statearr_19635_20753[(1)] = (11));

} else {
var statearr_19636_20754 = state_19585__$1;
(statearr_19636_20754[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (18))){
var inst_19574 = (state_19585[(2)]);
var state_19585__$1 = state_19585;
var statearr_19637_20757 = state_19585__$1;
(statearr_19637_20757[(2)] = inst_19574);

(statearr_19637_20757[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19586 === (8))){
var inst_19544 = (state_19585[(13)]);
var state_19585__$1 = state_19585;
var statearr_19646_20762 = state_19585__$1;
(statearr_19646_20762[(2)] = inst_19544);

(statearr_19646_20762[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__13572__auto__ = null;
var cljs$core$async$state_machine__13572__auto____0 = (function (){
var statearr_19648 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19648[(0)] = cljs$core$async$state_machine__13572__auto__);

(statearr_19648[(1)] = (1));

return statearr_19648;
});
var cljs$core$async$state_machine__13572__auto____1 = (function (state_19585){
while(true){
var ret_value__13573__auto__ = (function (){try{while(true){
var result__13574__auto__ = switch__13571__auto__(state_19585);
if(cljs.core.keyword_identical_QMARK_(result__13574__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__13574__auto__;
}
break;
}
}catch (e19651){var ex__13575__auto__ = e19651;
var statearr_19653_20769 = state_19585;
(statearr_19653_20769[(2)] = ex__13575__auto__);


if(cljs.core.seq((state_19585[(4)]))){
var statearr_19654_20770 = state_19585;
(statearr_19654_20770[(1)] = cljs.core.first((state_19585[(4)])));

} else {
throw ex__13575__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__13573__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20776 = state_19585;
state_19585 = G__20776;
continue;
} else {
return ret_value__13573__auto__;
}
break;
}
});
cljs$core$async$state_machine__13572__auto__ = function(state_19585){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__13572__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__13572__auto____1.call(this,state_19585);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__13572__auto____0;
cljs$core$async$state_machine__13572__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__13572__auto____1;
return cljs$core$async$state_machine__13572__auto__;
})()
})();
var state__15194__auto__ = (function (){var statearr_19661 = f__15193__auto__();
(statearr_19661[(6)] = c__15191__auto___20721);

return statearr_19661;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__15194__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map

goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_15693 = (function (this$){
var x__5373__auto__ = (((this$ == null))?null:this$);
var m__5374__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5374__auto__.call(null,this$));
} else {
var m__5372__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5372__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_15693(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_15702 = (function (this$){
var x__5373__auto__ = (((this$ == null))?null:this$);
var m__5374__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5373__auto__)]);
if((!((m__5374__auto__ == null)))){
return (m__5374__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5374__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5374__auto__.call(null,this$));
} else {
var m__5372__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5372__auto__ == null)))){
return (m__5372__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5372__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5372__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_15702(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__13846 = coll;
var G__13847 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__13846,G__13847) : shadow.dom.lazy_native_coll_seq.call(null,G__13846,G__13847));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5025__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5310__auto__,writer__5311__auto__,opt__5312__auto__){
return cljs.core._write(writer__5311__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__13894 = arguments.length;
switch (G__13894) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__13899 = arguments.length;
switch (G__13899) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__13909 = arguments.length;
switch (G__13909) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__13957 = arguments.length;
switch (G__13957) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__13991 = arguments.length;
switch (G__13991) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__14018 = arguments.length;
switch (G__14018) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5025__auto__ = (!((typeof document !== 'undefined')));
if(or__5025__auto__){
return or__5025__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e14044){if((e14044 instanceof Object)){
var e = e14044;
return console.log("didnt support attachEvent",el,e);
} else {
throw e14044;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5025__auto__ = (!((typeof document !== 'undefined')));
if(or__5025__auto__){
return or__5025__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__14058 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__14059 = null;
var count__14060 = (0);
var i__14061 = (0);
while(true){
if((i__14061 < count__14060)){
var el = chunk__14059.cljs$core$IIndexed$_nth$arity$2(null,i__14061);
var handler_15789__$1 = ((function (seq__14058,chunk__14059,count__14060,i__14061,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__14058,chunk__14059,count__14060,i__14061,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_15789__$1);


var G__15790 = seq__14058;
var G__15791 = chunk__14059;
var G__15792 = count__14060;
var G__15793 = (i__14061 + (1));
seq__14058 = G__15790;
chunk__14059 = G__15791;
count__14060 = G__15792;
i__14061 = G__15793;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14058);
if(temp__5823__auto__){
var seq__14058__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14058__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__14058__$1);
var G__15795 = cljs.core.chunk_rest(seq__14058__$1);
var G__15796 = c__5548__auto__;
var G__15797 = cljs.core.count(c__5548__auto__);
var G__15798 = (0);
seq__14058 = G__15795;
chunk__14059 = G__15796;
count__14060 = G__15797;
i__14061 = G__15798;
continue;
} else {
var el = cljs.core.first(seq__14058__$1);
var handler_15800__$1 = ((function (seq__14058,chunk__14059,count__14060,i__14061,el,seq__14058__$1,temp__5823__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__14058,chunk__14059,count__14060,i__14061,el,seq__14058__$1,temp__5823__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_15800__$1);


var G__15803 = cljs.core.next(seq__14058__$1);
var G__15804 = null;
var G__15805 = (0);
var G__15806 = (0);
seq__14058 = G__15803;
chunk__14059 = G__15804;
count__14060 = G__15805;
i__14061 = G__15806;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__14090 = arguments.length;
switch (G__14090) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__14138 = cljs.core.seq(events);
var chunk__14139 = null;
var count__14140 = (0);
var i__14141 = (0);
while(true){
if((i__14141 < count__14140)){
var vec__14160 = chunk__14139.cljs$core$IIndexed$_nth$arity$2(null,i__14141);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14160,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14160,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__15820 = seq__14138;
var G__15821 = chunk__14139;
var G__15822 = count__14140;
var G__15823 = (i__14141 + (1));
seq__14138 = G__15820;
chunk__14139 = G__15821;
count__14140 = G__15822;
i__14141 = G__15823;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14138);
if(temp__5823__auto__){
var seq__14138__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14138__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__14138__$1);
var G__15824 = cljs.core.chunk_rest(seq__14138__$1);
var G__15825 = c__5548__auto__;
var G__15826 = cljs.core.count(c__5548__auto__);
var G__15827 = (0);
seq__14138 = G__15824;
chunk__14139 = G__15825;
count__14140 = G__15826;
i__14141 = G__15827;
continue;
} else {
var vec__14179 = cljs.core.first(seq__14138__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14179,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14179,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__15833 = cljs.core.next(seq__14138__$1);
var G__15834 = null;
var G__15835 = (0);
var G__15836 = (0);
seq__14138 = G__15833;
chunk__14139 = G__15834;
count__14140 = G__15835;
i__14141 = G__15836;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__14193 = cljs.core.seq(styles);
var chunk__14195 = null;
var count__14196 = (0);
var i__14197 = (0);
while(true){
if((i__14197 < count__14196)){
var vec__14221 = chunk__14195.cljs$core$IIndexed$_nth$arity$2(null,i__14197);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14221,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14221,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__15851 = seq__14193;
var G__15852 = chunk__14195;
var G__15853 = count__14196;
var G__15854 = (i__14197 + (1));
seq__14193 = G__15851;
chunk__14195 = G__15852;
count__14196 = G__15853;
i__14197 = G__15854;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14193);
if(temp__5823__auto__){
var seq__14193__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14193__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__14193__$1);
var G__15865 = cljs.core.chunk_rest(seq__14193__$1);
var G__15866 = c__5548__auto__;
var G__15867 = cljs.core.count(c__5548__auto__);
var G__15868 = (0);
seq__14193 = G__15865;
chunk__14195 = G__15866;
count__14196 = G__15867;
i__14197 = G__15868;
continue;
} else {
var vec__14230 = cljs.core.first(seq__14193__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14230,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14230,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__15870 = cljs.core.next(seq__14193__$1);
var G__15871 = null;
var G__15872 = (0);
var G__15873 = (0);
seq__14193 = G__15870;
chunk__14195 = G__15871;
count__14196 = G__15872;
i__14197 = G__15873;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__14240_15874 = key;
var G__14240_15875__$1 = (((G__14240_15874 instanceof cljs.core.Keyword))?G__14240_15874.fqn:null);
switch (G__14240_15875__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_15886 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5025__auto__ = goog.string.startsWith(ks_15886,"data-");
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return goog.string.startsWith(ks_15886,"aria-");
}
})())){
el.setAttribute(ks_15886,value);
} else {
(el[ks_15886] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__14287){
var map__14288 = p__14287;
var map__14288__$1 = cljs.core.__destructure_map(map__14288);
var props = map__14288__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__14288__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__14295 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14295,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14295,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14295,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__14310 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__14310,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__14310;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__14316 = arguments.length;
switch (G__14316) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__14339){
var vec__14342 = p__14339;
var seq__14343 = cljs.core.seq(vec__14342);
var first__14344 = cljs.core.first(seq__14343);
var seq__14343__$1 = cljs.core.next(seq__14343);
var nn = first__14344;
var first__14344__$1 = cljs.core.first(seq__14343__$1);
var seq__14343__$2 = cljs.core.next(seq__14343__$1);
var np = first__14344__$1;
var nc = seq__14343__$2;
var node = vec__14342;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__14349 = nn;
var G__14350 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__14349,G__14350) : create_fn.call(null,G__14349,G__14350));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__14352 = nn;
var G__14353 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__14352,G__14353) : create_fn.call(null,G__14352,G__14353));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__14357 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14357,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14357,(1),null);
var seq__14364_15926 = cljs.core.seq(node_children);
var chunk__14365_15927 = null;
var count__14366_15928 = (0);
var i__14367_15929 = (0);
while(true){
if((i__14367_15929 < count__14366_15928)){
var child_struct_15930 = chunk__14365_15927.cljs$core$IIndexed$_nth$arity$2(null,i__14367_15929);
var children_15931 = shadow.dom.dom_node(child_struct_15930);
if(cljs.core.seq_QMARK_(children_15931)){
var seq__14470_15934 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_15931));
var chunk__14472_15935 = null;
var count__14473_15936 = (0);
var i__14474_15937 = (0);
while(true){
if((i__14474_15937 < count__14473_15936)){
var child_15939 = chunk__14472_15935.cljs$core$IIndexed$_nth$arity$2(null,i__14474_15937);
if(cljs.core.truth_(child_15939)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15939);


var G__15940 = seq__14470_15934;
var G__15941 = chunk__14472_15935;
var G__15942 = count__14473_15936;
var G__15943 = (i__14474_15937 + (1));
seq__14470_15934 = G__15940;
chunk__14472_15935 = G__15941;
count__14473_15936 = G__15942;
i__14474_15937 = G__15943;
continue;
} else {
var G__15944 = seq__14470_15934;
var G__15945 = chunk__14472_15935;
var G__15946 = count__14473_15936;
var G__15947 = (i__14474_15937 + (1));
seq__14470_15934 = G__15944;
chunk__14472_15935 = G__15945;
count__14473_15936 = G__15946;
i__14474_15937 = G__15947;
continue;
}
} else {
var temp__5823__auto___15949 = cljs.core.seq(seq__14470_15934);
if(temp__5823__auto___15949){
var seq__14470_15950__$1 = temp__5823__auto___15949;
if(cljs.core.chunked_seq_QMARK_(seq__14470_15950__$1)){
var c__5548__auto___15951 = cljs.core.chunk_first(seq__14470_15950__$1);
var G__15956 = cljs.core.chunk_rest(seq__14470_15950__$1);
var G__15957 = c__5548__auto___15951;
var G__15958 = cljs.core.count(c__5548__auto___15951);
var G__15959 = (0);
seq__14470_15934 = G__15956;
chunk__14472_15935 = G__15957;
count__14473_15936 = G__15958;
i__14474_15937 = G__15959;
continue;
} else {
var child_15961 = cljs.core.first(seq__14470_15950__$1);
if(cljs.core.truth_(child_15961)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15961);


var G__15964 = cljs.core.next(seq__14470_15950__$1);
var G__15965 = null;
var G__15966 = (0);
var G__15967 = (0);
seq__14470_15934 = G__15964;
chunk__14472_15935 = G__15965;
count__14473_15936 = G__15966;
i__14474_15937 = G__15967;
continue;
} else {
var G__15970 = cljs.core.next(seq__14470_15950__$1);
var G__15971 = null;
var G__15972 = (0);
var G__15973 = (0);
seq__14470_15934 = G__15970;
chunk__14472_15935 = G__15971;
count__14473_15936 = G__15972;
i__14474_15937 = G__15973;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_15931);
}


var G__15978 = seq__14364_15926;
var G__15979 = chunk__14365_15927;
var G__15980 = count__14366_15928;
var G__15981 = (i__14367_15929 + (1));
seq__14364_15926 = G__15978;
chunk__14365_15927 = G__15979;
count__14366_15928 = G__15980;
i__14367_15929 = G__15981;
continue;
} else {
var temp__5823__auto___15982 = cljs.core.seq(seq__14364_15926);
if(temp__5823__auto___15982){
var seq__14364_15984__$1 = temp__5823__auto___15982;
if(cljs.core.chunked_seq_QMARK_(seq__14364_15984__$1)){
var c__5548__auto___15986 = cljs.core.chunk_first(seq__14364_15984__$1);
var G__15987 = cljs.core.chunk_rest(seq__14364_15984__$1);
var G__15988 = c__5548__auto___15986;
var G__15989 = cljs.core.count(c__5548__auto___15986);
var G__15990 = (0);
seq__14364_15926 = G__15987;
chunk__14365_15927 = G__15988;
count__14366_15928 = G__15989;
i__14367_15929 = G__15990;
continue;
} else {
var child_struct_15991 = cljs.core.first(seq__14364_15984__$1);
var children_15992 = shadow.dom.dom_node(child_struct_15991);
if(cljs.core.seq_QMARK_(children_15992)){
var seq__14511_15993 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_15992));
var chunk__14513_15994 = null;
var count__14514_15995 = (0);
var i__14515_15996 = (0);
while(true){
if((i__14515_15996 < count__14514_15995)){
var child_15998 = chunk__14513_15994.cljs$core$IIndexed$_nth$arity$2(null,i__14515_15996);
if(cljs.core.truth_(child_15998)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_15998);


var G__15999 = seq__14511_15993;
var G__16000 = chunk__14513_15994;
var G__16001 = count__14514_15995;
var G__16002 = (i__14515_15996 + (1));
seq__14511_15993 = G__15999;
chunk__14513_15994 = G__16000;
count__14514_15995 = G__16001;
i__14515_15996 = G__16002;
continue;
} else {
var G__16003 = seq__14511_15993;
var G__16004 = chunk__14513_15994;
var G__16005 = count__14514_15995;
var G__16006 = (i__14515_15996 + (1));
seq__14511_15993 = G__16003;
chunk__14513_15994 = G__16004;
count__14514_15995 = G__16005;
i__14515_15996 = G__16006;
continue;
}
} else {
var temp__5823__auto___16007__$1 = cljs.core.seq(seq__14511_15993);
if(temp__5823__auto___16007__$1){
var seq__14511_16008__$1 = temp__5823__auto___16007__$1;
if(cljs.core.chunked_seq_QMARK_(seq__14511_16008__$1)){
var c__5548__auto___16009 = cljs.core.chunk_first(seq__14511_16008__$1);
var G__16010 = cljs.core.chunk_rest(seq__14511_16008__$1);
var G__16011 = c__5548__auto___16009;
var G__16012 = cljs.core.count(c__5548__auto___16009);
var G__16013 = (0);
seq__14511_15993 = G__16010;
chunk__14513_15994 = G__16011;
count__14514_15995 = G__16012;
i__14515_15996 = G__16013;
continue;
} else {
var child_16014 = cljs.core.first(seq__14511_16008__$1);
if(cljs.core.truth_(child_16014)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16014);


var G__16015 = cljs.core.next(seq__14511_16008__$1);
var G__16016 = null;
var G__16017 = (0);
var G__16018 = (0);
seq__14511_15993 = G__16015;
chunk__14513_15994 = G__16016;
count__14514_15995 = G__16017;
i__14515_15996 = G__16018;
continue;
} else {
var G__16020 = cljs.core.next(seq__14511_16008__$1);
var G__16021 = null;
var G__16022 = (0);
var G__16023 = (0);
seq__14511_15993 = G__16020;
chunk__14513_15994 = G__16021;
count__14514_15995 = G__16022;
i__14515_15996 = G__16023;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_15992);
}


var G__16024 = cljs.core.next(seq__14364_15984__$1);
var G__16025 = null;
var G__16026 = (0);
var G__16027 = (0);
seq__14364_15926 = G__16024;
chunk__14365_15927 = G__16025;
count__14366_15928 = G__16026;
i__14367_15929 = G__16027;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__14568 = cljs.core.seq(node);
var chunk__14569 = null;
var count__14570 = (0);
var i__14571 = (0);
while(true){
if((i__14571 < count__14570)){
var n = chunk__14569.cljs$core$IIndexed$_nth$arity$2(null,i__14571);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__16037 = seq__14568;
var G__16038 = chunk__14569;
var G__16039 = count__14570;
var G__16040 = (i__14571 + (1));
seq__14568 = G__16037;
chunk__14569 = G__16038;
count__14570 = G__16039;
i__14571 = G__16040;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__14568);
if(temp__5823__auto__){
var seq__14568__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__14568__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__14568__$1);
var G__16042 = cljs.core.chunk_rest(seq__14568__$1);
var G__16043 = c__5548__auto__;
var G__16044 = cljs.core.count(c__5548__auto__);
var G__16045 = (0);
seq__14568 = G__16042;
chunk__14569 = G__16043;
count__14570 = G__16044;
i__14571 = G__16045;
continue;
} else {
var n = cljs.core.first(seq__14568__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__16046 = cljs.core.next(seq__14568__$1);
var G__16047 = null;
var G__16048 = (0);
var G__16049 = (0);
seq__14568 = G__16046;
chunk__14569 = G__16047;
count__14570 = G__16048;
i__14571 = G__16049;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__14594 = arguments.length;
switch (G__14594) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__14602 = arguments.length;
switch (G__14602) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__14614 = arguments.length;
switch (G__14614) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5025__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5025__auto__)){
return or__5025__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5755__auto__ = [];
var len__5749__auto___16066 = arguments.length;
var i__5750__auto___16067 = (0);
while(true){
if((i__5750__auto___16067 < len__5749__auto___16066)){
args__5755__auto__.push((arguments[i__5750__auto___16067]));

var G__16068 = (i__5750__auto___16067 + (1));
i__5750__auto___16067 = G__16068;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((0) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5756__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__14679_16070 = cljs.core.seq(nodes);
var chunk__14681_16072 = null;
var count__14682_16073 = (0);
var i__14683_16074 = (0);
while(true){
if((i__14683_16074 < count__14682_16073)){
var node_16075 = chunk__14681_16072.cljs$core$IIndexed$_nth$arity$2(null,i__14683_16074);
fragment.appendChild(shadow.dom._to_dom(node_16075));


var G__16078 = seq__14679_16070;
var G__16079 = chunk__14681_16072;
var G__16080 = count__14682_16073;
var G__16081 = (i__14683_16074 + (1));
seq__14679_16070 = G__16078;
chunk__14681_16072 = G__16079;
count__14682_16073 = G__16080;
i__14683_16074 = G__16081;
continue;
} else {
var temp__5823__auto___16083 = cljs.core.seq(seq__14679_16070);
if(temp__5823__auto___16083){
var seq__14679_16085__$1 = temp__5823__auto___16083;
if(cljs.core.chunked_seq_QMARK_(seq__14679_16085__$1)){
var c__5548__auto___16087 = cljs.core.chunk_first(seq__14679_16085__$1);
var G__16091 = cljs.core.chunk_rest(seq__14679_16085__$1);
var G__16092 = c__5548__auto___16087;
var G__16093 = cljs.core.count(c__5548__auto___16087);
var G__16094 = (0);
seq__14679_16070 = G__16091;
chunk__14681_16072 = G__16092;
count__14682_16073 = G__16093;
i__14683_16074 = G__16094;
continue;
} else {
var node_16096 = cljs.core.first(seq__14679_16085__$1);
fragment.appendChild(shadow.dom._to_dom(node_16096));


var G__16097 = cljs.core.next(seq__14679_16085__$1);
var G__16098 = null;
var G__16099 = (0);
var G__16100 = (0);
seq__14679_16070 = G__16097;
chunk__14681_16072 = G__16098;
count__14682_16073 = G__16099;
i__14683_16074 = G__16100;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq14659){
var self__5735__auto__ = this;
return self__5735__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq14659));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__14754_16104 = cljs.core.seq(scripts);
var chunk__14755_16105 = null;
var count__14756_16106 = (0);
var i__14757_16107 = (0);
while(true){
if((i__14757_16107 < count__14756_16106)){
var vec__14817_16109 = chunk__14755_16105.cljs$core$IIndexed$_nth$arity$2(null,i__14757_16107);
var script_tag_16110 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14817_16109,(0),null);
var script_body_16111 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14817_16109,(1),null);
eval(script_body_16111);


var G__16113 = seq__14754_16104;
var G__16114 = chunk__14755_16105;
var G__16115 = count__14756_16106;
var G__16116 = (i__14757_16107 + (1));
seq__14754_16104 = G__16113;
chunk__14755_16105 = G__16114;
count__14756_16106 = G__16115;
i__14757_16107 = G__16116;
continue;
} else {
var temp__5823__auto___16117 = cljs.core.seq(seq__14754_16104);
if(temp__5823__auto___16117){
var seq__14754_16118__$1 = temp__5823__auto___16117;
if(cljs.core.chunked_seq_QMARK_(seq__14754_16118__$1)){
var c__5548__auto___16119 = cljs.core.chunk_first(seq__14754_16118__$1);
var G__16120 = cljs.core.chunk_rest(seq__14754_16118__$1);
var G__16121 = c__5548__auto___16119;
var G__16122 = cljs.core.count(c__5548__auto___16119);
var G__16123 = (0);
seq__14754_16104 = G__16120;
chunk__14755_16105 = G__16121;
count__14756_16106 = G__16122;
i__14757_16107 = G__16123;
continue;
} else {
var vec__14835_16124 = cljs.core.first(seq__14754_16118__$1);
var script_tag_16125 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14835_16124,(0),null);
var script_body_16126 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14835_16124,(1),null);
eval(script_body_16126);


var G__16127 = cljs.core.next(seq__14754_16118__$1);
var G__16128 = null;
var G__16129 = (0);
var G__16130 = (0);
seq__14754_16104 = G__16127;
chunk__14755_16105 = G__16128;
count__14756_16106 = G__16129;
i__14757_16107 = G__16130;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__14849){
var vec__14851 = p__14849;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14851,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__14851,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__14916 = arguments.length;
switch (G__14916) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__15023 = cljs.core.seq(style_keys);
var chunk__15024 = null;
var count__15025 = (0);
var i__15026 = (0);
while(true){
if((i__15026 < count__15025)){
var it = chunk__15024.cljs$core$IIndexed$_nth$arity$2(null,i__15026);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16155 = seq__15023;
var G__16156 = chunk__15024;
var G__16157 = count__15025;
var G__16158 = (i__15026 + (1));
seq__15023 = G__16155;
chunk__15024 = G__16156;
count__15025 = G__16157;
i__15026 = G__16158;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__15023);
if(temp__5823__auto__){
var seq__15023__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15023__$1)){
var c__5548__auto__ = cljs.core.chunk_first(seq__15023__$1);
var G__16163 = cljs.core.chunk_rest(seq__15023__$1);
var G__16164 = c__5548__auto__;
var G__16165 = cljs.core.count(c__5548__auto__);
var G__16166 = (0);
seq__15023 = G__16163;
chunk__15024 = G__16164;
count__15025 = G__16165;
i__15026 = G__16166;
continue;
} else {
var it = cljs.core.first(seq__15023__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16170 = cljs.core.next(seq__15023__$1);
var G__16171 = null;
var G__16172 = (0);
var G__16173 = (0);
seq__15023 = G__16170;
chunk__15024 = G__16171;
count__15025 = G__16172;
i__15026 = G__16173;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5323__auto__,k__5324__auto__){
var self__ = this;
var this__5323__auto____$1 = this;
return this__5323__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5324__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5325__auto__,k15059,else__5326__auto__){
var self__ = this;
var this__5325__auto____$1 = this;
var G__15095 = k15059;
var G__15095__$1 = (((G__15095 instanceof cljs.core.Keyword))?G__15095.fqn:null);
switch (G__15095__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15059,else__5326__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5343__auto__,f__5344__auto__,init__5345__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5346__auto__,p__15103){
var vec__15106 = p__15103;
var k__5347__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15106,(0),null);
var v__5348__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15106,(1),null);
return (f__5344__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5344__auto__.cljs$core$IFn$_invoke$arity$3(ret__5346__auto__,k__5347__auto__,v__5348__auto__) : f__5344__auto__.call(null,ret__5346__auto__,k__5347__auto__,v__5348__auto__));
}),init__5345__auto__,this__5343__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5338__auto__,writer__5339__auto__,opts__5340__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
var pr_pair__5341__auto__ = (function (keyval__5342__auto__){
return cljs.core.pr_sequential_writer(writer__5339__auto__,cljs.core.pr_writer,""," ","",opts__5340__auto__,keyval__5342__auto__);
});
return cljs.core.pr_sequential_writer(writer__5339__auto__,pr_pair__5341__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5340__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15058){
var self__ = this;
var G__15058__$1 = this;
return (new cljs.core.RecordIter((0),G__15058__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5321__auto__){
var self__ = this;
var this__5321__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5318__auto__){
var self__ = this;
var this__5318__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5327__auto__){
var self__ = this;
var this__5327__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5319__auto__){
var self__ = this;
var this__5319__auto____$1 = this;
var h__5134__auto__ = self__.__hash;
if((!((h__5134__auto__ == null)))){
return h__5134__auto__;
} else {
var h__5134__auto____$1 = (function (coll__5320__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5320__auto__));
})(this__5319__auto____$1);
(self__.__hash = h__5134__auto____$1);

return h__5134__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15060,other15061){
var self__ = this;
var this15060__$1 = this;
return (((!((other15061 == null)))) && ((((this15060__$1.constructor === other15061.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15060__$1.x,other15061.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15060__$1.y,other15061.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15060__$1.__extmap,other15061.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5333__auto__,k__5334__auto__){
var self__ = this;
var this__5333__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5334__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5333__auto____$1),self__.__meta),k__5334__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5334__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5330__auto__,k15059){
var self__ = this;
var this__5330__auto____$1 = this;
var G__15170 = k15059;
var G__15170__$1 = (((G__15170 instanceof cljs.core.Keyword))?G__15170.fqn:null);
switch (G__15170__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15059);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5331__auto__,k__5332__auto__,G__15058){
var self__ = this;
var this__5331__auto____$1 = this;
var pred__15174 = cljs.core.keyword_identical_QMARK_;
var expr__15175 = k__5332__auto__;
if(cljs.core.truth_((pred__15174.cljs$core$IFn$_invoke$arity$2 ? pred__15174.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__15175) : pred__15174.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__15175)))){
return (new shadow.dom.Coordinate(G__15058,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__15174.cljs$core$IFn$_invoke$arity$2 ? pred__15174.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__15175) : pred__15174.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__15175)))){
return (new shadow.dom.Coordinate(self__.x,G__15058,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5332__auto__,G__15058),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5336__auto__){
var self__ = this;
var this__5336__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5322__auto__,G__15058){
var self__ = this;
var this__5322__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__15058,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5328__auto__,entry__5329__auto__){
var self__ = this;
var this__5328__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5329__auto__)){
return this__5328__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5329__auto__,(0)),cljs.core._nth(entry__5329__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5328__auto____$1,entry__5329__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5369__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5369__auto__,writer__5370__auto__){
return cljs.core._write(writer__5370__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__15078){
var extmap__5365__auto__ = (function (){var G__15212 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15078,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__15078)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__15212);
} else {
return G__15212;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__15078),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__15078),null,cljs.core.not_empty(extmap__5365__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5323__auto__,k__5324__auto__){
var self__ = this;
var this__5323__auto____$1 = this;
return this__5323__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5324__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5325__auto__,k15240,else__5326__auto__){
var self__ = this;
var this__5325__auto____$1 = this;
var G__15276 = k15240;
var G__15276__$1 = (((G__15276 instanceof cljs.core.Keyword))?G__15276.fqn:null);
switch (G__15276__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k15240,else__5326__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5343__auto__,f__5344__auto__,init__5345__auto__){
var self__ = this;
var this__5343__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5346__auto__,p__15282){
var vec__15283 = p__15282;
var k__5347__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15283,(0),null);
var v__5348__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15283,(1),null);
return (f__5344__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5344__auto__.cljs$core$IFn$_invoke$arity$3(ret__5346__auto__,k__5347__auto__,v__5348__auto__) : f__5344__auto__.call(null,ret__5346__auto__,k__5347__auto__,v__5348__auto__));
}),init__5345__auto__,this__5343__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5338__auto__,writer__5339__auto__,opts__5340__auto__){
var self__ = this;
var this__5338__auto____$1 = this;
var pr_pair__5341__auto__ = (function (keyval__5342__auto__){
return cljs.core.pr_sequential_writer(writer__5339__auto__,cljs.core.pr_writer,""," ","",opts__5340__auto__,keyval__5342__auto__);
});
return cljs.core.pr_sequential_writer(writer__5339__auto__,pr_pair__5341__auto__,"#shadow.dom.Size{",", ","}",opts__5340__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__15239){
var self__ = this;
var G__15239__$1 = this;
return (new cljs.core.RecordIter((0),G__15239__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5321__auto__){
var self__ = this;
var this__5321__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5318__auto__){
var self__ = this;
var this__5318__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5327__auto__){
var self__ = this;
var this__5327__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5319__auto__){
var self__ = this;
var this__5319__auto____$1 = this;
var h__5134__auto__ = self__.__hash;
if((!((h__5134__auto__ == null)))){
return h__5134__auto__;
} else {
var h__5134__auto____$1 = (function (coll__5320__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5320__auto__));
})(this__5319__auto____$1);
(self__.__hash = h__5134__auto____$1);

return h__5134__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this15244,other15245){
var self__ = this;
var this15244__$1 = this;
return (((!((other15245 == null)))) && ((((this15244__$1.constructor === other15245.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15244__$1.w,other15245.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15244__$1.h,other15245.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this15244__$1.__extmap,other15245.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5333__auto__,k__5334__auto__){
var self__ = this;
var this__5333__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5334__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5333__auto____$1),self__.__meta),k__5334__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5334__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5330__auto__,k15240){
var self__ = this;
var this__5330__auto____$1 = this;
var G__15312 = k15240;
var G__15312__$1 = (((G__15312 instanceof cljs.core.Keyword))?G__15312.fqn:null);
switch (G__15312__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k15240);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5331__auto__,k__5332__auto__,G__15239){
var self__ = this;
var this__5331__auto____$1 = this;
var pred__15314 = cljs.core.keyword_identical_QMARK_;
var expr__15315 = k__5332__auto__;
if(cljs.core.truth_((pred__15314.cljs$core$IFn$_invoke$arity$2 ? pred__15314.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__15315) : pred__15314.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__15315)))){
return (new shadow.dom.Size(G__15239,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__15314.cljs$core$IFn$_invoke$arity$2 ? pred__15314.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__15315) : pred__15314.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__15315)))){
return (new shadow.dom.Size(self__.w,G__15239,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5332__auto__,G__15239),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5336__auto__){
var self__ = this;
var this__5336__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5322__auto__,G__15239){
var self__ = this;
var this__5322__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__15239,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5328__auto__,entry__5329__auto__){
var self__ = this;
var this__5328__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5329__auto__)){
return this__5328__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5329__auto__,(0)),cljs.core._nth(entry__5329__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5328__auto____$1,entry__5329__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5369__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5369__auto__,writer__5370__auto__){
return cljs.core._write(writer__5370__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__15257){
var extmap__5365__auto__ = (function (){var G__15340 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__15257,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__15257)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__15340);
} else {
return G__15340;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__15257),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__15257),null,cljs.core.not_empty(extmap__5365__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5613__auto__ = opts;
var l__5614__auto__ = a__5613__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5614__auto__)){
var G__16316 = (i + (1));
var G__16317 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__16316;
ret = G__16317;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__15376){
var vec__15377 = p__15376;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15377,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15377,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__15384 = arguments.length;
switch (G__15384) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5821__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5821__auto__)){
var child = temp__5821__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__16335 = ps;
var G__16336 = (i + (1));
el__$1 = G__16335;
i = G__16336;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__15415 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15415,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15415,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15415,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__15428_16344 = cljs.core.seq(props);
var chunk__15429_16345 = null;
var count__15430_16346 = (0);
var i__15431_16347 = (0);
while(true){
if((i__15431_16347 < count__15430_16346)){
var vec__15446_16349 = chunk__15429_16345.cljs$core$IIndexed$_nth$arity$2(null,i__15431_16347);
var k_16350 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15446_16349,(0),null);
var v_16351 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15446_16349,(1),null);
el.setAttributeNS((function (){var temp__5823__auto__ = cljs.core.namespace(k_16350);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16350),v_16351);


var G__16354 = seq__15428_16344;
var G__16355 = chunk__15429_16345;
var G__16356 = count__15430_16346;
var G__16357 = (i__15431_16347 + (1));
seq__15428_16344 = G__16354;
chunk__15429_16345 = G__16355;
count__15430_16346 = G__16356;
i__15431_16347 = G__16357;
continue;
} else {
var temp__5823__auto___16359 = cljs.core.seq(seq__15428_16344);
if(temp__5823__auto___16359){
var seq__15428_16361__$1 = temp__5823__auto___16359;
if(cljs.core.chunked_seq_QMARK_(seq__15428_16361__$1)){
var c__5548__auto___16362 = cljs.core.chunk_first(seq__15428_16361__$1);
var G__16363 = cljs.core.chunk_rest(seq__15428_16361__$1);
var G__16364 = c__5548__auto___16362;
var G__16365 = cljs.core.count(c__5548__auto___16362);
var G__16366 = (0);
seq__15428_16344 = G__16363;
chunk__15429_16345 = G__16364;
count__15430_16346 = G__16365;
i__15431_16347 = G__16366;
continue;
} else {
var vec__15464_16367 = cljs.core.first(seq__15428_16361__$1);
var k_16368 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15464_16367,(0),null);
var v_16369 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15464_16367,(1),null);
el.setAttributeNS((function (){var temp__5823__auto____$1 = cljs.core.namespace(k_16368);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ns = temp__5823__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_16368),v_16369);


var G__16372 = cljs.core.next(seq__15428_16361__$1);
var G__16373 = null;
var G__16374 = (0);
var G__16375 = (0);
seq__15428_16344 = G__16372;
chunk__15429_16345 = G__16373;
count__15430_16346 = G__16374;
i__15431_16347 = G__16375;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__15485 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15485,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15485,(1),null);
var seq__15492_16377 = cljs.core.seq(node_children);
var chunk__15494_16378 = null;
var count__15495_16379 = (0);
var i__15496_16380 = (0);
while(true){
if((i__15496_16380 < count__15495_16379)){
var child_struct_16382 = chunk__15494_16378.cljs$core$IIndexed$_nth$arity$2(null,i__15496_16380);
if((!((child_struct_16382 == null)))){
if(typeof child_struct_16382 === 'string'){
var text_16383 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16383),child_struct_16382].join(''));
} else {
var children_16384 = shadow.dom.svg_node(child_struct_16382);
if(cljs.core.seq_QMARK_(children_16384)){
var seq__15566_16385 = cljs.core.seq(children_16384);
var chunk__15568_16386 = null;
var count__15569_16387 = (0);
var i__15570_16388 = (0);
while(true){
if((i__15570_16388 < count__15569_16387)){
var child_16389 = chunk__15568_16386.cljs$core$IIndexed$_nth$arity$2(null,i__15570_16388);
if(cljs.core.truth_(child_16389)){
node.appendChild(child_16389);


var G__16391 = seq__15566_16385;
var G__16392 = chunk__15568_16386;
var G__16393 = count__15569_16387;
var G__16394 = (i__15570_16388 + (1));
seq__15566_16385 = G__16391;
chunk__15568_16386 = G__16392;
count__15569_16387 = G__16393;
i__15570_16388 = G__16394;
continue;
} else {
var G__16395 = seq__15566_16385;
var G__16396 = chunk__15568_16386;
var G__16397 = count__15569_16387;
var G__16398 = (i__15570_16388 + (1));
seq__15566_16385 = G__16395;
chunk__15568_16386 = G__16396;
count__15569_16387 = G__16397;
i__15570_16388 = G__16398;
continue;
}
} else {
var temp__5823__auto___16399 = cljs.core.seq(seq__15566_16385);
if(temp__5823__auto___16399){
var seq__15566_16400__$1 = temp__5823__auto___16399;
if(cljs.core.chunked_seq_QMARK_(seq__15566_16400__$1)){
var c__5548__auto___16402 = cljs.core.chunk_first(seq__15566_16400__$1);
var G__16403 = cljs.core.chunk_rest(seq__15566_16400__$1);
var G__16404 = c__5548__auto___16402;
var G__16405 = cljs.core.count(c__5548__auto___16402);
var G__16406 = (0);
seq__15566_16385 = G__16403;
chunk__15568_16386 = G__16404;
count__15569_16387 = G__16405;
i__15570_16388 = G__16406;
continue;
} else {
var child_16407 = cljs.core.first(seq__15566_16400__$1);
if(cljs.core.truth_(child_16407)){
node.appendChild(child_16407);


var G__16409 = cljs.core.next(seq__15566_16400__$1);
var G__16410 = null;
var G__16411 = (0);
var G__16412 = (0);
seq__15566_16385 = G__16409;
chunk__15568_16386 = G__16410;
count__15569_16387 = G__16411;
i__15570_16388 = G__16412;
continue;
} else {
var G__16413 = cljs.core.next(seq__15566_16400__$1);
var G__16414 = null;
var G__16415 = (0);
var G__16416 = (0);
seq__15566_16385 = G__16413;
chunk__15568_16386 = G__16414;
count__15569_16387 = G__16415;
i__15570_16388 = G__16416;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16384);
}
}


var G__16417 = seq__15492_16377;
var G__16418 = chunk__15494_16378;
var G__16419 = count__15495_16379;
var G__16420 = (i__15496_16380 + (1));
seq__15492_16377 = G__16417;
chunk__15494_16378 = G__16418;
count__15495_16379 = G__16419;
i__15496_16380 = G__16420;
continue;
} else {
var G__16422 = seq__15492_16377;
var G__16423 = chunk__15494_16378;
var G__16424 = count__15495_16379;
var G__16425 = (i__15496_16380 + (1));
seq__15492_16377 = G__16422;
chunk__15494_16378 = G__16423;
count__15495_16379 = G__16424;
i__15496_16380 = G__16425;
continue;
}
} else {
var temp__5823__auto___16426 = cljs.core.seq(seq__15492_16377);
if(temp__5823__auto___16426){
var seq__15492_16427__$1 = temp__5823__auto___16426;
if(cljs.core.chunked_seq_QMARK_(seq__15492_16427__$1)){
var c__5548__auto___16428 = cljs.core.chunk_first(seq__15492_16427__$1);
var G__16429 = cljs.core.chunk_rest(seq__15492_16427__$1);
var G__16430 = c__5548__auto___16428;
var G__16431 = cljs.core.count(c__5548__auto___16428);
var G__16432 = (0);
seq__15492_16377 = G__16429;
chunk__15494_16378 = G__16430;
count__15495_16379 = G__16431;
i__15496_16380 = G__16432;
continue;
} else {
var child_struct_16433 = cljs.core.first(seq__15492_16427__$1);
if((!((child_struct_16433 == null)))){
if(typeof child_struct_16433 === 'string'){
var text_16434 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_16434),child_struct_16433].join(''));
} else {
var children_16435 = shadow.dom.svg_node(child_struct_16433);
if(cljs.core.seq_QMARK_(children_16435)){
var seq__15601_16436 = cljs.core.seq(children_16435);
var chunk__15603_16437 = null;
var count__15604_16438 = (0);
var i__15605_16439 = (0);
while(true){
if((i__15605_16439 < count__15604_16438)){
var child_16441 = chunk__15603_16437.cljs$core$IIndexed$_nth$arity$2(null,i__15605_16439);
if(cljs.core.truth_(child_16441)){
node.appendChild(child_16441);


var G__16444 = seq__15601_16436;
var G__16445 = chunk__15603_16437;
var G__16446 = count__15604_16438;
var G__16447 = (i__15605_16439 + (1));
seq__15601_16436 = G__16444;
chunk__15603_16437 = G__16445;
count__15604_16438 = G__16446;
i__15605_16439 = G__16447;
continue;
} else {
var G__16448 = seq__15601_16436;
var G__16449 = chunk__15603_16437;
var G__16450 = count__15604_16438;
var G__16451 = (i__15605_16439 + (1));
seq__15601_16436 = G__16448;
chunk__15603_16437 = G__16449;
count__15604_16438 = G__16450;
i__15605_16439 = G__16451;
continue;
}
} else {
var temp__5823__auto___16454__$1 = cljs.core.seq(seq__15601_16436);
if(temp__5823__auto___16454__$1){
var seq__15601_16457__$1 = temp__5823__auto___16454__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15601_16457__$1)){
var c__5548__auto___16460 = cljs.core.chunk_first(seq__15601_16457__$1);
var G__16461 = cljs.core.chunk_rest(seq__15601_16457__$1);
var G__16462 = c__5548__auto___16460;
var G__16463 = cljs.core.count(c__5548__auto___16460);
var G__16464 = (0);
seq__15601_16436 = G__16461;
chunk__15603_16437 = G__16462;
count__15604_16438 = G__16463;
i__15605_16439 = G__16464;
continue;
} else {
var child_16472 = cljs.core.first(seq__15601_16457__$1);
if(cljs.core.truth_(child_16472)){
node.appendChild(child_16472);


var G__16480 = cljs.core.next(seq__15601_16457__$1);
var G__16481 = null;
var G__16482 = (0);
var G__16483 = (0);
seq__15601_16436 = G__16480;
chunk__15603_16437 = G__16481;
count__15604_16438 = G__16482;
i__15605_16439 = G__16483;
continue;
} else {
var G__16487 = cljs.core.next(seq__15601_16457__$1);
var G__16488 = null;
var G__16489 = (0);
var G__16490 = (0);
seq__15601_16436 = G__16487;
chunk__15603_16437 = G__16488;
count__15604_16438 = G__16489;
i__15605_16439 = G__16490;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_16435);
}
}


var G__16492 = cljs.core.next(seq__15492_16427__$1);
var G__16493 = null;
var G__16494 = (0);
var G__16495 = (0);
seq__15492_16377 = G__16492;
chunk__15494_16378 = G__16493;
count__15495_16379 = G__16494;
i__15496_16380 = G__16495;
continue;
} else {
var G__16498 = cljs.core.next(seq__15492_16427__$1);
var G__16499 = null;
var G__16500 = (0);
var G__16501 = (0);
seq__15492_16377 = G__16498;
chunk__15494_16378 = G__16499;
count__15495_16379 = G__16500;
i__15496_16380 = G__16501;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5755__auto__ = [];
var len__5749__auto___16509 = arguments.length;
var i__5750__auto___16510 = (0);
while(true){
if((i__5750__auto___16510 < len__5749__auto___16509)){
args__5755__auto__.push((arguments[i__5750__auto___16510]));

var G__16513 = (i__5750__auto___16510 + (1));
i__5750__auto___16510 = G__16513;
continue;
} else {
}
break;
}

var argseq__5756__auto__ = ((((1) < args__5755__auto__.length))?(new cljs.core.IndexedSeq(args__5755__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5756__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq15662){
var G__15663 = cljs.core.first(seq15662);
var seq15662__$1 = cljs.core.next(seq15662);
var self__5734__auto__ = this;
return self__5734__auto__.cljs$core$IFn$_invoke$arity$variadic(G__15663,seq15662__$1);
}));


//# sourceMappingURL=shadow.dom.js.map

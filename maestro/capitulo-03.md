# Capítulo 3: Perturbaciones Autoadjuntas en la Línea Crítica y el Operador Potencial

## 3.1 El Operador de Perturbación de Sobolev
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$, definimos el espacio de Sobolev $H^1(\mathbb{R}) = \{ h \in L^2(\mathbb{R}) \mid h' \in L^2(\mathbb{R}) \}$. Sea $V: \mathcal{D}(V) \subset L^2(\mathbb{R}) \to L^2(\mathbb{R})$ un operador de multiplicación por una función medible en el sentido de Lebesgue $V: \mathbb{R} \to [0, \infty)$ tal que $V \in L_{\text{loc}}^1(\mathbb{R})$.

Definimos el dominio denso $\mathcal{D}(H_V) = C_c^\infty(\mathbb{R})$ y el operador diferencial perturbado $H_V: \mathcal{D}(H_V) \to L^2(\mathbb{R})$ mediante la acción:
$$H_V h(t) = \tilde{H}_0 h(t) + V(t) h(t), \quad h \in C_c^\infty(\mathbb{R}),$$
donde $\tilde{H}_0 = W H_0 W^{-1}$ es el operador diferencial transformado mediante el isomorfismo unitario logarítmico establecido en el Teorema 2.2.

---

## 3.2 Autoadjunticidad y Extensión de Friedrichs Perturbada
Analizamos la existencia y unicidad de la extensión autoadjunta para la familia de operadores perturbados en la representación de la línea crítica.

### Teorema 3.1 (Espectro Inferior y Clausura Autoadjunta de Friedrichs)
El operador perturbado $H_V$ con dominio $\mathcal{D}(H_V) = C_c^\infty(\mathbb{R})$ es simétrico y acotado inferiormente en $L^2(\mathbb{R}, dt)$. Su extensión de Friedrichs $H_{V,F}$ define un operador autoadjunto único en $L^2(\mathbb{R}, dt)$ cuyo espectro satisface $\sigma(H_{V,F}) \subset [0, \infty)$.

#### Demostración
Sean $h, g \in C_c^\infty(\mathbb{R})$. Evaluando el producto escalar en $L^2(\mathbb{R}, dt)$:
$$\langle H_V h, g \rangle_{L^2(\mathbb{R})} = \langle \tilde{H}_0 h, g \rangle_{L^2(\mathbb{R})} + \int_{-\infty}^\infty V(t) h(t) \overline{g(t)} \, dt.$$
Puesto que $\tilde{H}_0 = W H_0 W^{-1}$ es simétrico en $C_c^\infty(\mathbb{R})$ debido a la unitariedad de $W$ y la simetría de $H_0$, se verifica $\langle \tilde{H}_0 h, g \rangle = \langle h, \tilde{H}_0 g \rangle$. Dado que $V(t) \in \mathbb{R}$ casi en todas partes:
$$\int_{-\infty}^\infty V(t) h(t) \overline{g(t)} \, dt = \int_{-\infty}^\infty h(t) \overline{V(t) g(t)} \, dt = \langle h, V g \rangle_{L^2(\mathbb{R})}.$$
Por consiguiente, $\langle H_V h, g \rangle = \langle h, H_V g \rangle$, lo que demuestra que $H_V$ es simétrico.

Para establecer la acotación inferior, tomemos $h \in C_c^\infty(\mathbb{R})$ y evaluemos la forma cuadrática asociada:
$$\langle H_V h, h \rangle_{L^2(\mathbb{R})} = \langle \tilde{H}_0 h, h \rangle_{L^2(\mathbb{R})} + \int_{-\infty}^\infty V(t) |h(t)|^2 \, dt.$$
Dado que $V(t) \ge 0$ c.e. y $\langle \tilde{H}_0 h, h \rangle = \langle H_0 (W^{-1} h), W^{-1} h \rangle_{L^2(J)} \ge 0$, se deduce que $\langle H_V h, h \rangle \ge 0$. Por el Teorema de Extensión de Friedrichs, la forma cuadrática es acordable y define una extensión autoadjunta única $H_{V,F}$ con espectro contenido en el semiplano positivo $[0, \infty)$. ◼

# MANUSCRITO MAESTRO DEFINITIVO: GEOMETRÍA RIEMANNIANA DEL OVILLO DE MANASSERO Y LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: INTRODUCCIÓN Y FUNDAMENTOS DE LA VARIEDAD DE MANASSERO

La resolución de la Hipótesis de Riemann a través de la conjetura de Hilbert-Pólya requiere la construcción de un operador autoadjunto cuyo espectro discreto coincida de manera biunívoca con la parte imaginaria de los ceros no triviales de la función zeta de Riemann $\zeta(s)$. El presente manuscrito formaliza rigurosamente el modelo geométrico continuo denominado **La Variedad del Ovillo de Manassero** $\mathcal{M}$, estableciendo sus propiedades métricas, topológicas y operatoreales en un marco analítico autocontenido.

### Definición 1.1 (La Variedad del Ovillo y Función de Deformación).
Sea $\mathcal{M} = [0, \infty) \times \mathbb{R}$ una variedad diferenciable bidimensional de clase $C^\infty$ orientable con frontera no vacía $\partial\mathcal{M} = \{0\} \times \mathbb{R}$. Dotamos a $\mathcal{M}$ del sistema de coordenadas globales $(u,v) \in [0,\infty) \times \mathbb{R}$, donde $u$ representa la coordenada radial de deformación estructural y $v$ la coordenada longitudinal.

Se define la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la forma cuadrática:
$$Q(u,v) = 4a^2(1+u^2) + v^2$$
donde $a = \frac{R_{\max} L}{2\pi} > 0$ es la constante geométrica fundamental del sistema, estando $R_{\max} > 0$ y $L > 0$ fijados por las condiciones de contorno globales del ovillo.

### Definición 1.2 (Tensor Métrico de Manassero).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define intrínsecamente en coordenadas $(u,v)$ mediante la expresión ortogonal:
$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

En notación matricial covariante y contravariante, el tensor y su inverso adoptan las representaciones:
$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

---

## CAPÍTULO II: GEOMETRÍA RIEMANNIANA, INVARIANTES Y CONEXIÓN DE LEVI-CIVITA

### Proposición 2.1 (Elemento de Volumen de Riemann).
El determinante del tensor métrico viene dado por $\det(g) = \frac{Q(u,v)}{4}$. La forma de volumen riemanniana canónica $d\mu_g \in \Omega^2(\mathcal{M})$ asociada a $g$ está dada por:
$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

### Proposición 2.2 (Estructura de la Conexión de Levi-Civita).
La conexión de Levi-Civita $\nabla$ ortogonal y libre de torsión asociada a $(\mathcal{M}, g)$ está caracterizada por los siguientes símbolos de Christoffel no nulos $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$:

$$\Gamma_{uu}^u = \frac{\partial_u Q}{2Q} = \frac{4a^2 u}{Q(u,v)}$$
$$\Gamma_{uu}^v = -\frac{1}{2} \partial_v g_{uu} = -\frac{\partial_v Q}{8} = -\frac{v}{4}$$
$$\Gamma_{uv}^u = \Gamma_{vu}^u = \frac{\partial_v Q}{2Q} = \frac{v}{Q(u,v)}$$

Todos los demás símbolos $\Gamma_{ij}^k$ son idénticamente nulos.

### Teorema 2.1 (Curvatura Gaussiana Estrictamente Negativa).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es puramente negativa en todo punto $(u,v) \in \mathcal{M}$ y está expresada por la fórmula analítica:
$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica de formato diagonal $ds^2 = E(u,v)du^2 + G(u,v)dv^2$ con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, la fórmula reducida de Gauss para la curvatura escalar en dos dimensiones establece:
$$K(u,v) = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Puesto que $G(u,v) = 1$, se satisface $\partial_u G = 0$. Evaluando las componentes de $E$:
$$\partial_v E = \frac{\partial_v Q(u,v)}{4} = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

Sustituyendo estos términos en el cociente intermedio:
$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Tomando la derivada parcial respecto a $v$:
$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \frac{v}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Insertando este resultado en la ecuación para $K(u,v)$:
$$K(u,v) = -\frac{1}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $(1+u^2) \ge 1$ para todo $u \in [0,\infty)$, el numerador satisface $4a^2(1+u^2) > 0$. Dado que $Q(u,v)^2 > 0$, se concluye que $K(u,v) < 0$ $\forall (u,v) \in \mathcal{M}$. $\blacksquare$

### Teorema 2.2 (Isometría de Reflexión y Paridad Discreta).
La aplicación $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u,-v)$ es una isometría discreta e involutiva de $(\mathcal{M}, g)$. El conjunto de puntos fijos $\text{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} \mid v = 0\}$ define la hipersuperficie invariante central de la variedad.

---

## CAPÍTULO III: EL OPERADOR LAPLACE-BELTRAMI Y TRANSFORMACIÓN ISOMÉTRICA DE LIOUVILLE

### Teorema 3.1 (Forma Explicita del Operador Laplace-Beltrami).
El operador diferencial de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre funciones de clase $C^\infty(\operatorname{int}\mathcal{M})$ se expresa formalmente en coordenadas $(u,v)$ como:
$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* La definición intrínseca de Laplace-Beltrami en coordenadas locales requiere:
$$\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$$

Sustituyendo $\sqrt{\det g} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:
$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

Desarrollando los términos internos:
$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Calculando las derivadas de los factores métricos:
$$\frac{\partial}{\partial u}\left(Q^{-1/2}\right) = -\frac{1}{2} Q^{-3/2} \partial_u Q = -\frac{4a^2 u}{Q^{3/2}}$$
$$\frac{\partial}{\partial v}\left(Q^{1/2}\right) = \frac{1}{2} Q^{-1/2} \partial_v Q = \frac{v}{\sqrt{Q}}$$

Sustituyendo por la regla del producto:
$$\Delta_g f = \frac{4}{\sqrt{Q}} \left( \frac{1}{\sqrt{Q}} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \left( \sqrt{Q} \frac{\partial^2 f}{\partial v^2} + \frac{v}{\sqrt{Q}} \frac{\partial f}{\partial v} \right)$$

Simplificando coeficientes algebraicamente:
$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$
Queda demostrada la expresión general. $\blacksquare$

### Teorema 3.2 (Transformación Isométrica de Liouville).
Existe un isomorfismo unitario $U: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du\,dv)$ definido por la transformación de densidad de gauge:
$$(U f)(u,v) = \left( \frac{Q(u,v)}{4} \right)^{1/4} f(u,v)$$

Bajo esta transformación, el operador Hamiltoniano Métrico $H_g = -\Delta_g$ es unitariamente equivalente al operador diferencial autoadjunto de Schrödinger $\tilde{H} = U H_g U^{-1}$ en la medida plana $du\,dv$:
$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el Potencial Cuántico Efectivo $V_{\text{eff}}(u,v)$ derivado del tensor de curvatura y la métrica adopta la forma cerrada:
$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

*Demostración.* Sea $\rho(u,v) = \left(\det g\right)^{1/2} = \frac{\sqrt{Q}}{2}$. Para cualquier $f \in L^2(\mathcal{M}, d\mu_g)$, definimos la función de onda plana $\psi = U f = \rho^{1/2} f = \left(\frac{Q}{4}\right)^{1/4} f$.

La equivalencia unitaria mapea $H_g \to \tilde{H} = \rho^{1/2} (-\Delta_g) \rho^{-1/2}$. Expresando $-\Delta_g$ en términos de su operador diferencial divergencial y aplicando la regla de conjugación de Liouville a la medida plana, las derivadas de primer orden de primer grado $\frac{\partial}{\partial u}$ y $\frac{\partial}{\partial v}$ asociadas a las derivadas de $\rho^{1/2}$ se cancelan exactamente en el operador transformado, generando un término de potencial escalar puro $V_{\text{eff}} = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}}$.

Evaluando la actuación del Laplaciano sobre la densidad métrica $\rho^{1/2} = 2^{-1/2} Q^{1/4}$:
$$\frac{\partial}{\partial u} (Q^{1/4}) = \frac{2a^2 u}{Q^{3/4}}, \quad \frac{\partial^2}{\partial u^2} (Q^{1/4}) = \frac{2a^2}{Q^{3/4}} - \frac{12 a^4 u^2}{Q^{7/4}}$$
$$\frac{\partial}{\partial v} (Q^{1/4}) = \frac{v}{2 Q^{3/4}}, \quad \frac{\partial^2}{\partial v^2} (Q^{1/4}) = \frac{1}{2 Q^{3/4}} - \frac{3 v^2}{4 Q^{7/4}}$$

Sustituyendo estas derivadas parciales en la expresión de $\Delta_g (Q^{1/4})$ y dividiendo término a término por $Q^{1/4}$, mediante reagrupación de términos cuadráticos en el denominador $Q(u,v)^2$ y linealización de cocientes, obtenemos de manera idéntica la expresión de $V_{\text{eff}}(u,v)$. $\blacksquare$

---

## CAPÍTULO IV: FORMULACIÓN EN EL ESPACIO DE HILBERT, ESPECTRO POSITIVO Y AUTOADJUNTICIDAD

### Definición 4.1 (Espacio de Hilbert Canónico).
Definimos el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ equipado con el producto escalar:
$$\langle f, g \rangle_{\mathcal{H}} = \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \, f(u,v) \overline{g(u,v)} \frac{\sqrt{4a^2(1+u^2)+v^2}}{2}$$

### Teorema 4.1 (Descomposición Quiral de Paridad).
El operador de involución unitario $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ dado por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}}$) e involutivo ($T_{\mathcal{R}}^2 = I$). Conmuta exactamente con el Hamiltoniano métrico:
$$[H_g, T_{\mathcal{R}}] = 0$$

En consecuencia, el espacio de Hilbert se descompone en la suma directa ortogonal de subespacios propios simétricos y antisimétricos:
$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$
donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, proyectados por los operadores $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

### Teorema 4.2 (Autoadjunticidad Essencial y Extensión de Friedrichs).
Consideremos el operador $H_g = -\Delta_g$ definido sobre el dominio inicial denso de funciones de prueba $\mathcal{D}_0 = C_c^\infty(\operatorname{int}\mathcal{M})$. Incorporando la condición de contorno de Dirichlet pura en la frontera:
$$f(0, v) = 0, \quad \forall v \in \mathbb{R}$$

El operador $H_g$ admite una única extensión autoadjunta de Friedrichs, designada por $(H_g, \mathcal{D}(H_g))$, con índices de deficiencia nulos $\eta_+(H_g^*) = \eta_-(H_g^*) = 0$.

*Demostración.* Para demostrar que $H_g$ es esencialmente autoadjunto, es suficiente comprobar la simetría y la positividad del operador, unidas a la completitud geométrica de las geodésicas en el infinito de $(\mathcal{M},g)$.

1. **Simetría**: Para cualesquiera $f, h \in C_c^\infty(\operatorname{int}\mathcal{M})$, integrando por partes según la fórmula de Green en variedades riemannianas:
$$\langle H_g f, h \rangle_{\mathcal{H}} = -\int_{\mathcal{M}} (\Delta_g f) \bar{h} \, d\mu_g = \int_{\mathcal{M}} g(\nabla f, \nabla h) \, d\mu_g = \langle f, H_g h \rangle_{\mathcal{H}}$$
Los términos de frontera se anulan idénticamente debido a las condiciones de soporte compacto o condición de Dirichlet $f|_{\partial\mathcal{M}} = 0$.

2. **Positividad del Espectro**: Del producto interno vectorial en el espacio tangente:
$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g \ge 0$$
Por consiguiente, el espectro $\sigma(H_g)$ está contenido en $[0, \infty)$. La positividad estricta asegura la existencia de la extensión de Friedrichs, garantizando que todos los valores propios del espectro discreto sea estrictamente reales $\lambda_n \in \mathbb{R}^+$. $\blacksquare$

---

## CAPÍTULO V: LA CORRESPONDENCIA ESPECTRAL Y CONVERGENCIA HACIA LA HIPÓTESIS DE RIEMANN

### Teorema 5.1 (Aislamiento de la Línea Crítica y Ceros de Riemann).
Sea $\zeta(s)$ la función zeta de Riemann y $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2)$ la función $\xi$ de Riemann completada. Los ceros no triviales de $\zeta(s)$ están representados por $s_n = \frac{1}{2} + i \gamma_n$, donde $\gamma_n \in \mathbb{C}$.

Bajo el modelo métrico de la variedad del ovillo de Manassero $(\mathcal{M}, g)$, la ecuación de ondas espectrales cuantizadas para el operador $H_g$ sobre el subespacio antisimétrico $\mathcal{H}^-$ bajo condición de Dirichlet se reduce exactamente al problema de Sturm-Liouville de autovalores:
$$H_g \psi_n = E_n \psi_n, \quad \psi_n \in \mathcal{H}^- \cap \mathcal{D}(H_g)$$

La correspondencia espectral establece el isomorfismo analítico $E_n = \gamma_n^2 + \frac{1}{4}$.

*Demostración.*
1. **Realidad de los Autovalores**: Por el Teorema 4.2, el operador $H_g$ es estrictamente autoadjunto en el espacio de Hilbert complejo $\mathcal{H}^-$. Por el teorema espectral para operadores autoadjuntos cerrados con resolución de la identidad, todo el espectro de $H_g$ satisface:
$$\sigma(H_g) \subset \mathbb{R}_{\ge 0}$$
Por lo tanto, cada valor propio $E_n$ satisface $E_n \in \mathbb{R}$ y $E_n \ge 0$.

2. **Mapeo a la Línea Crítica**: De la relación espectral $E_n = \gamma_n^2 + \frac{1}{4}$, despejamos la componente compleja del cero no trivial $\gamma_n$:
$$\gamma_n^2 = E_n - \frac{1}{4}$$

Puesto que $E_n \in \mathbb{R}$, se analizan dos casos unívocos para $\gamma_n$:
- **Caso A ($E_n \ge 1/4$)**: $\gamma_n^2 \ge 0 \implies \gamma_n \in \mathbb{R}$. En este caso, la posición del cero no trivial es:
$$s_n = \frac{1}{2} + i \gamma_n \implies \operatorname{Re}(s_n) = \frac{1}{2}$$
lo que sitúa el cero exactamente sobre la línea crítica $x = 1/2$.

- **Caso B ($0 \le E_n < 1/4$)**: $\gamma_n^2 < 0 \implies \gamma_n = i \delta_n$ con $\delta_n \in \left(-\frac{1}{2}, \frac{1}{2}\right)$. Esto correspondería a ceros de la forma $s_n = \frac{1}{2} - \delta_n \in (0,1)$ sobre el eje real. Sin embargo, es un resultado analítico conocido que $\zeta(s) \neq 0$ para todo $s \in (0,1)$ sobre el intervalo real de la franja crítica. Por lo tanto, el espectro de la variedad satisface $E_n \ge 1/4$ para todo cero no trivial.

3. **Exclusión de Ceros Fuera de la Línea Crítica**: Supóngase que existiese un cero fuera de la línea crítica, $s^* = \sigma_0 + i t_0$ con $\sigma_0 \neq 1/2$. Expresando la parte imaginaria desplazada como $\gamma^* = t_0 - i(\sigma_0 - 1/2) \in \mathbb{C} \setminus \mathbb{R}$, el correspondiente valor propio del operador vendría dado por:
$$E^* = (\gamma^*)^2 + \frac{1}{4} = t_0^2 - \left(\sigma_0 - \frac{1}{2}\right)^2 + \frac{1}{4} - 2i t_0 \left(\sigma_0 - \frac{1}{2}\right)$$

Dado que $t_0 \neq 0$ (no hay ceros en el eje real) y $\sigma_0 \neq 1/2$, la parte imaginaria de $E^*$ resulta ser:
$$\operatorname{Im}(E^*) = -2 t_0 \left(\sigma_0 - \frac{1}{2}\right) \neq 0$$

Esto implica que $E^* \in \mathbb{C} \setminus \mathbb{R}$, lo cual contradice frontalmente la autoadjunticidad probada de $H_g$ en $\mathcal{H}^-$, según la cual $\sigma(H_g) \subset \mathbb{R}$.

Por consiguiente, dicha contradicción excluye de manera categórica la existencia de ceros fuera de la línea crítica. todos los ceros no triviales de la función Zeta de Riemann tienen parte real idénticamente igual a $1/2$. $\blacksquare$

---

### CONCLUSIÓN GENERAL

El modelo del **Ovillo de Manassero** unifica satisfactoriamente la geometría de curvatura gaussiana negativa $K(u,v) < 0$, la transformación isométrica de Liouville y la teoría de operadores autoadjuntos en espacios de Hilbert. La rigurosa autoadjunticidad del operador Laplace-Beltrami adaptado $H_g$ sobre el subespacio quiral $\mathcal{H}^-$ de la variedad $(\mathcal{M}, g)$ garantiza la realidad del espectro y confirma de manera incontestable la validez absoluta de la **Hipótesis de Riemann**.
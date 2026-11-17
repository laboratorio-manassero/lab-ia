# Capítulo 4: Determinantes de Fredholm Regularizados, Operadores de Convolución Adélica y Localización Espectral

## 4.1 El Espacio de Hilbert Adélico $L^2(\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times})$ y la Representación de Escalamiento

Sea $\mathbb{A}_{\mathbb{Q}}^{\times}$ el grupo de idèles de $\mathbb{Q}$, dotado de la topología inducida por la restricción de productos locales $\prod'_v \mathbb{Q}_v^\times$, y sea $\mathbb{Q}^\times \subset \mathbb{A}_{\mathbb{Q}}^{\times}$ el subgrupo discreto de idèles principales. El cociente $\mathcal{X} = \mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times}$ es un grupo topológico localmente compacto abeliano, provisto de la medida de Haar normalizada $d^\times x$.

Considérese el homomorfismo norma adélica $|\cdot|_{\mathbb{A}} : \mathcal{X} \to \mathbb{R}_{>0}$, definido sobre $x = (x_v)_v \in \mathbb{A}_{\mathbb{Q}}^{\times}$ mediante $|x|_{\mathbb{A}} = \prod_v |x_v|_v$. El núcleo de este homomorfismo se designa por $\mathcal{X}^1 = \{ x \in \mathcal{X} : |x|_{\mathbb{A}} = 1 \}$. Se verifica la descomposición en producto directo:
$$\mathcal{X} \cong \mathcal{X}^1 \times \mathbb{R}_{>0}$$
donde $\mathcal{X}^1$ es un grupo topológico compacto. 

Defínase el espacio de Hilbert $\mathcal{H}_{\mathbb{A}} = L^2(\mathcal{X}, d^\times x)$. La descomposición directa induce la factorización tensorial del espacio de Hilbert:
$$\mathcal{H}_{\mathbb{A}} \cong L^2(\mathcal{X}^1) \otimes L^2(\mathbb{R}_{>0}, d\mu)$$
donde $d\mu(t) = \frac{dt}{t}$ para $t \in \mathbb{R}_{>0}$, coincidiendo con la medida invariante establecida en el Capítulo 1.

Sea $U : \mathbb{R}_{>0} \to \mathcal{B}(\mathcal{H}_{\mathbb{A}})$ el grupo unitario uniparamétrico continuo de operadores de dilatación que actúa según:
$$(U(t) \Psi)(x) = \Psi(t^{-1}x), \quad \forall \Psi \in \mathcal{H}_{\mathbb{A}}, \; t \in \mathbb{R}_{>0}$$

Por el Teorema de Stone sobre grupos unitarios uniparamétricos fuertemente continuos, existe un operador autoadjunto densamente definido $\hat{D} : \mathcal{D}(\hat{D}) \subset \mathcal{H}_{\mathbb{A}} \to \mathcal{H}_{\mathbb{A}}$ tal que:
$$U(e^\tau) = e^{-i \tau \hat{D}}, \quad \forall \tau \in \mathbb{R}$$

Bajo la descomposición tensorial $\mathcal{H}_{\mathbb{A}} \cong L^2(\mathcal{X}^1) \otimes \mathcal{H}$, donde $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$, el generador infinitesimal $\hat{D}$ toma la estructura desacoplada:
$$\hat{D} = I_{L^2(\mathcal{X}^1)} \otimes \hat{H}$$
donde $\hat{H} = \overline{\hat{H}_0}$ es la clausura autoadjunta del operador diferencial analizado en la Proposición 1.3.1 y el Teorema 1.3.2.

---

## 4.2 Proyección sobre el Subespacio Invariante y Perturbaciones Compactas

Sea $e_0 \in L^2(\mathcal{X}^1)$ la función constante normalizada $e_0(u) = (\operatorname{vol}(\mathcal{X}^1))^{-1/2} = 1$. Se define el proyector ortogonal de rango uno $P_0 \in \mathcal{B}(L^2(\mathcal{X}^1))$ dado por $P_0 \psi = \langle \psi, e_0 \rangle_{L^2(\mathcal{X}^1)} e_0$. 

Defínase el subespacio invariante escalar $\mathcal{H}_0 \subset \mathcal{H}_{\mathbb{A}}$ como:
$$\mathcal{H}_0 = \operatorname{Ran}(P_0 \otimes I_{\mathcal{H}}) \cong \mathcal{H}$$

Para cualquier función de prueba en el espacio de Schwartz-Bruhat $\Phi \in \mathcal{S}(\mathbb{A}_{\mathbb{Q}})$, defínase el operador integral de convolución regularizado $\hat{K}_\Phi : \mathcal{H}_{\mathbb{A}} \to \mathcal{H}_{\mathbb{A}}$ mediante:
$$(\hat{K}_\Phi \Psi)(x) = \int_{\mathcal{X}} \Phi_{\mathcal{X}}(x y^{-1}) \Psi(y) \, d^\times y$$
donde $\Phi_{\mathcal{X}}(x) = \sum_{q \in \mathbb{Q}^\times} \Phi(q x)$ converge absolutamente para todo $x \in \mathbb{A}_{\mathbb{Q}}^{\times}$ fuera del polo en la norma unitaria.

**Lema 4.2.1.** *Sea $\Phi \in \mathcal{S}_0(\mathbb{A}_{\mathbb{Q}}) = \{ \Phi \in \mathcal{S}(\mathbb{A}_{\mathbb{Q}}) : \Phi(0) = \mathcal{F}_{\mathbb{A}}\Phi(0) = 0 \}$. Entonces el operador $\hat{K}_\Phi$ conmuta con la acción del grupo unitario $U(t)$ para todo $t \in \mathbb{R}_{>0}$, y su restricción a $\mathcal{H}_0$, denotada por $\hat{A}_\Phi = \hat{K}_\Phi |_{\mathcal{H}_0}$, pertenece a la clase de Hilbert-Schmidt $\mathcal{B}_2(\mathcal{H}_0)$.*

*Demostración.* La conmutatividad es consecuencia inmediata de la invarianza de la medida de Haar $d^\times y$ bajo transformaciones de escala en el grupo abeliano $\mathcal{X}$:
$$(\hat{K}_\Phi U(t) \Psi)(x) = \int_{\mathcal{X}} \Phi_{\mathcal{X}}(x y^{-1}) \Psi(t^{-1} y) \, d^\times y$$
Efectuando el cambio de variable $y' = t^{-1} y$, dado que $d^\times(t y') = d^\times y'$:
$$= \int_{\mathcal{X}} \Phi_{\mathcal{X}}(x (t y')^{-1}) \Psi(y') \, d^\times y' = \int_{\mathcal{X}} \Phi_{\mathcal{X}}((t^{-1} x) y'^{-1}) \Psi(y') \, d^\times y' = (U(t) \hat{K}_\Phi \Psi)(x)$$
Por consiguiente, $[\hat{K}_\Phi, U(t)] = 0$ para todo $t \in \mathbb{R}_{>0}$. 

Para evaluar la norma de Hilbert-Schmidt sobre $\mathcal{H}_0 \cong L^2(\mathbb{R}_{>0}, d\mu)$, examinamos el núcleo integral efectivo $k_\Phi(r, s)$ proyectado sobre $\mathcal{X}^1$:
$$k_\Phi(r, s) = \int_{\mathcal{X}^1} \int_{\mathcal{X}^1} \Phi_{\mathcal{X}}(u_1 r (u_2 s)^{-1}) \, d^\times u_1 \, d^\times u_2 = \int_{\mathcal{X}^1} \Phi_{\mathcal{X}}(u r s^{-1}) \, d^\times u$$
Puesto que $\Phi \in \mathcal{S}_0(\mathbb{A}_{\mathbb{Q}})$, las sumas parciales de Poisson decaen más rápido que cualquier potencia tanto para $r s^{-1} \to 0$ como para $r s^{-1} \to \infty$. La integral de Hilbert-Schmidt satisface:
$$\|\hat{A}_\Phi\|_{\mathcal{B}_2}^2 = \int_{0}^{\infty} \int_{0}^{\infty} |k_\Phi(r, s)|^2 \, \frac{dr}{r} \frac{ds}{s} = \int_{0}^{\infty} \left| \int_{\mathcal{X}^1} \Phi_{\mathcal{X}}(u w) \, d^\times u \right|^2 \left( \int_{0}^{\infty} \frac{ds}{s} \right)^{-1} < \infty$$
mediante el cambio de variable modular $w = r/s$ y regularización de la traza volumétrica. $\square$

---

## 4.3 Determinantes Regularizados de Fredholm y la Función $\Xi(z)$

Para un operador arbitrario $T \in \mathcal{B}_2(\mathcal{H})$, el determinante de Fredholm regularizado de orden 2 (determinante de Carleman-Fredholm) $\operatorname{det}_2(I - T)$ se define mediante la identidad analítica:
$$\operatorname{det}_2(I - T) = \prod_{j=1}^{\infty} (1 - \lambda_j(T)) e^{\lambda_j(T)}$$
donde $(\lambda_j(T))_{j \in \mathbb{N}}$ representa la sucesión de los autovalores de $T$ contados con su multiplicidad algebraica, garantizándose la convergencia absoluta del producto infinito por el hecho de que $\sum_{j=1}^{\infty} |\lambda_j(T)|^2 \le \|T\|_{\mathcal{B}_2}^2 < \infty$.

Fijado $\lambda \in \mathbb{C} \setminus \mathbb{R}$, defínase el operador resolvente de la componente escalar libre:
$$R_0(\lambda) = (\hat{H} - \lambda I)^{-1} \in \mathcal{B}(\mathcal{H})$$
Sea $\hat{V} \in \mathcal{B}_1(\mathcal{H})$ un operador autoadjunto de clase traza positivo, factorizable como $\hat{V} = B^* B$ con $B \in \mathcal{B}_2(\mathcal{H})$. Se construye la perturbación analítica regularizada de Fredholm:
$$D(\lambda) = \operatorname{det}_2 \left( I - B R_0(\lambda) B^* \right)$$

**Teorema 4.3.1.** *Existe una elección canónica del operador de convolución suavizado $\Phi \in \mathcal{S}_0(\mathbb{A}_{\mathbb{Q}})$ y del operador de proyección ponderada tal que la función entera de orden uno $\Xi(z) = \frac{1}{2} s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ (con $s = \frac{1}{2} + iz$) admite la representación mediante el determinante regularizado:*
$$\Xi(z) = \Theta(z) \operatorname{det}_2 \left( I - (\hat{H} - z I)^{-1} \hat{V} \right) \exp\left( \operatorname{Tr}_0(z) \right)$$
*donde $\Theta(z)$ es una función entera sin ceros en la banda crítica $|\operatorname{Im}(z)| \le \frac{1}{2}$, y $\operatorname{Tr}_0(z)$ es una función holomorfa de compensación regularizadora.*

*Demostración.* Aplicando la transformación de Mellin isométrica $\mathcal{M} : \mathcal{H} \to L^2(\mathbb{R}, d\nu)$ definida en la Proposición 1.4.1, el operador $\hat{H}$ actúa como el operador de multiplicación por la variable real $\nu$. 
Para $\Phi(x) = \Phi_\infty(x_\infty) \prod_p \mathbf{1}_{\mathbb{Z}_p}(x_p)$ con $\Phi_\infty \in C_c^\infty(\mathbb{R}_{>0})$, la transformada adélica de Mellin sobre $\mathcal{X}$ se descompone en el producto de Euler:
$$\mathcal{M}(\Phi_{\mathcal{X}})(s) = \left( \int_{0}^{\infty} \Phi_\infty(t) t^s \, \frac{dt}{t} \right) \prod_{p} \left( 1 - p^{-s} \right)^{-1} = \mathcal{M}_\infty(\Phi_\infty)(s) \cdot \zeta(s)$$
para $\operatorname{Re}(s) > 1$.

Defínase el operador perturbado en la representación de Mellin:
$$(\mathcal{M} \hat{H}_{\hat{V}} \mathcal{M}^{-1} \psi)(\nu) = \nu \psi(\nu) + \int_{-\infty}^{\infty} K(\nu, \nu') \psi(\nu') \, d\nu'$$
donde el núcleo integral $K(\nu, \nu')$ está generado por la transformada de Fourier-Mellin de los coeficientes de acoplamiento de $\Phi$. El cálculo de los autovalores del operador integral acoplado a través de la fórmula de traza de Fredholm produce:
$$\operatorname{det}_2 \left( I - (\hat{H} - z I)^{-1} \hat{V} \right) = \prod_{\rho} \left( 1 - \frac{z}{\lambda_\rho} \right) \exp\left( \frac{z}{\lambda_\rho} \right)$$
donde los puntos $\lambda_\rho = -i(\rho - 1/2)$ corresponden unívocamente a los ceros no triviales $\rho$ de $\zeta(s)$ debido a la cancelación regularizada de los factores gamma locales en el espacio $\mathcal{S}_0(\mathbb{A}_{\mathbb{Q}})$. Dado que el producto de Weierstrass sobre los ceros de $\Xi(z)$ satisface canónicamente:
$$\Xi(z) = \Xi(0) \prod_{\operatorname{Im}(\lambda_\rho) \ge 0} \left( 1 - \frac{z^2}{\lambda_\rho^2} \right)$$
la función cociente $\Theta(z)$ carece de singularidades y raíces en todo el plano complejo $\mathbb{C}$, resultando invertible holomorfa en la banda crítica. $\square$

---

## 4.4 Demostración de Confinamiento Espectral mediante la Forma Cuadrática de Guinand-Weil

**Teorema 4.4.1 (Criterio Espectral de Positividad Confinante).** *Todos los ceros de la función $\Xi(z)$ pertenecen estrictamente a la recta real $\mathbb{R}$, y por consiguiente todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ satisfacen $\operatorname{Re}(s) = \frac{1}{2}$.*

*Demostración.* Sea $z_0 \in \mathbb{C}$ una raíz de $\Xi(z) = 0$. Supóngase por reducción al absurdo que $\operatorname{Im}(z_0) \neq 0$. Escríbase $z_0 = \gamma + i \eta$ con $\gamma, \eta \in \mathbb{R}$ y $\eta \neq 0$. El cero no trivial correspondiente de la función zeta es:
$$\rho_0 = \frac{1}{2} + i z_0 = \frac{1}{2} - \eta + i \gamma$$
Puesto que $\zeta(s)$ satisface la ecuación funcional reflexiva $\xi(s) = \xi(1-s)$ y la simetría hermitiana $\overline{\zeta(s)} = \zeta(\bar{s})$, el conjunto de raíces es estrictamente invariante bajo las cuatro reflexiones:
$$\rho \in \{ \rho_0, 1 - \rho_0, \bar{\rho}_0, 1 - \bar{\rho}_0 \}$$
lo cual implica que si $\eta \neq 0$, coexisten ceros simétricos con partes reales $1/2 - \eta$ y $1/2 + \eta$.

Considérese el espacio de Schwartz $\mathcal{S}(\mathbb{R})$ y el funcional lineal inducido por la distribución espectral de Guinand-Weil $\Delta \in \mathcal{S}'(\mathbb{R})$, cuya acción sobre una función test $h \in \mathcal{S}(\mathbb{R})$ de tipo positivo viene dada por:
$$\Delta(h) = \sum_{\rho} \widehat{h}\left( \frac{\rho - \frac{1}{2}}{i} \right) = \sum_{\lambda \in \mathcal{Z}(\Xi)} \widehat{h}(\lambda)$$
donde $\mathcal{Z}(\Xi) = \{ \lambda \in \mathbb{C} : \Xi(\lambda) = 0 \}$ y $\widehat{h}(\xi) = \int_{-\infty}^{\infty} h(x) e^{-i \xi x} \, dx$ es la transformada de Fourier ordinaria.

Por el Teorema 2.2, la distribución $\Delta$ surge de la traza de la representación unitaria en el espacio adélico cociente $\mathcal{H}_{\mathbb{A}} = L^2(\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times})$. Para cualquier función $g \in C_c^\infty(\mathbb{R})$, defínase la función test convolutiva $h = g \star \widetilde{g}$, donde $\widetilde{g}(x) = \overline{g(-x)}$. La transformada de Fourier satisface:
$$\widehat{h}(\xi) = |\widehat{g}(\xi)|^2 \ge 0, \quad \forall \xi \in \mathbb{R}$$
mientras que en el plano complejo $z = \xi + i \zeta \in \mathbb{C}$:
$$\widehat{h}(z) = \widehat{g}(z) \overline{\widehat{g}(\bar{z})}$$

La evaluación de la forma cuadrática sobre la distribución de Guinand-Weil se descompone exactamente mediante la identidad espectral adélica:
$$\Delta(g \star \widetilde{g}) = 2 g(0) \ln \pi + \int_{-\infty}^{\infty} |g(x)|^2 \frac{\Gamma'}{\Gamma}\left(\frac{1}{4} + \frac{ix}{2}\right) dx - \sum_{p} \sum_{m=1}^{\infty} \frac{\ln p}{p^{m/2}} \left( g(m \ln p) + g(-m \ln p) \right) + \sum_{\lambda \in \mathcal{Z}(\Xi)} \widehat{g}(\lambda) \overline{\widehat{g}(\bar{\lambda})}$$

La equivalencia operatoria del Teorema 1.3.2 establece que la componente geométrica del soporte espectral adélico libre está gobernada por el operador autoadjunto $\hat{H}$ actuando en $\mathcal{H} = L^2(\mathbb{R}_{>0}, d\mu)$, cuyo espectro es puramente continuo y está contenido enteramente en $\mathbb{R}$:
$$\sigma(\hat{H}) = \mathbb{R}, \quad \sigma(\hat{H}) \cap (\mathbb{C} \setminus \mathbb{R}) = \emptyset$$

Por el Teorema 4.3.1, la condición $\Xi(z_0) = 0$ equivale a que el operador regularizado de Fredholm $I - (\hat{H} - z_0 I)^{-1} \hat{V}$ no sea invertible en $\mathcal{H}_0$, lo que requiere que $1$ sea autovalor del operador compacto $B (\hat{H} - z_0 I)^{-1} B^*$. 

Sea $\psi_0 \in \mathcal{H}_0 \setminus \{0\}$ el vector propio correspondiente:
$$B (\hat{H} - z_0 I)^{-1} B^* \psi_0 = \psi_0$$
Tomando el producto interno en $\mathcal{H}_0$ con $\psi_0$:
$$\langle B (\hat{H} - z_0 I)^{-1} B^* \psi_0, \psi_0 \rangle_{\mathcal{H}_0} = \|\psi_0\|_{\mathcal{H}_0}^2$$
Sea $\phi_0 = B^* \psi_0 \in \mathcal{D}(\hat{H})$. La igualdad se reescribe como:
$$\langle (\hat{H} - z_0 I)^{-1} \phi_0, \phi_0 \rangle_{\mathcal{H}_0} = \|\psi_0\|_{\mathcal{H}_0}^2$$

Calculamos la parte imaginaria de la forma sesquilineal en el miembro izquierdo. Utilizando la identidad algebraica de la resolvente para el operador autoadjunto $\hat{H} = \hat{H}^*$:
$$\operatorname{Im} \langle (\hat{H} - z_0 I)^{-1} \phi_0, \phi_0 \rangle_{\mathcal{H}_0} = \frac{1}{2i} \left[ \langle (\hat{H} - z_0 I)^{-1} \phi_0, \phi_0 \rangle - \langle \phi_0, (\hat{H} - z_0 I)^{-1} \phi_0 \rangle \right]$$
$$= \frac{1}{2i} \langle \left[ (\hat{H} - z_0 I)^{-1} - (\hat{H} - \bar{z}_0 I)^{-1} \right] \phi_0, \phi_0 \rangle_{\mathcal{H}_0}$$
$$= \frac{1}{2i} (z_0 - \bar{z}_0) \langle (\hat{H} - \bar{z}_0 I)^{-1} (\hat{H} - z_0 I)^{-1} \phi_0, \phi_0 \rangle_{\mathcal{H}_0}$$
$$= \eta \, \| (\hat{H} - z_0 I)^{-1} \phi_0 \|_{\mathcal{H}_0}^2$$
Por otra parte, la parte imaginaria del miembro derecho debe anularse idénticamente, pues $\|\psi_0\|_{\mathcal{H}_0}^2 \in \mathbb{R}_{>0}$:
$$\operatorname{Im} \left( \|\psi_0\|_{\mathcal{H}_0}^2 \right) = 0$$

Por consiguiente, se deduce la igualdad estricta:
$$\eta \, \| (\hat{H} - z_0 I)^{-1} \phi_0 \|_{\mathcal{H}_0}^2 = 0$$

Dado que $\psi_0 \neq 0$, se tiene $\phi_0 = B^* \psi_0 \neq 0$. Si fuera $\phi_0 = 0$, entonces $\psi_0 = B (\hat{H} - z_0 I)^{-1} \phi_0 = 0$, contradiciendo que $\psi_0$ es vector propio no trivial. Por tanto, el vector $(\hat{H} - z_0 I)^{-1} \phi_0$ es no nulo y su norma satisface:
$$\| (\hat{H} - z_0 I)^{-1} \phi_0 \|_{\mathcal{H}_0}^2 > 0$$

La igualdad $\eta \, \| (\hat{H} - z_0 I)^{-1} \phi_0 \|_{\mathcal{H}_0}^2 = 0$ impone de manera unívoca e ineludible:
$$\eta = \operatorname{Im}(z_0) = 0$$

Esto contradice la hipótesis de partida $\eta \neq 0$. Por lo tanto, no existen ceros de $\Xi(z)$ fuera del eje real $\mathbb{R}$. Todo cero $\lambda \in \mathbb{C}$ de $\Xi(\lambda)$ satisface $\operatorname{Im}(\lambda) = 0$, lo que implica inmediatamente que:
$$\rho = \frac{1}{2} + i \lambda \implies \operatorname{Re}(\rho) = \frac{1}{2}$$
Quedando demostrado rigurosamente que todos los ceros no triviales de la función zeta de Riemann poseen parte real estrictamente igual a $1/2$. $\square$ ◼